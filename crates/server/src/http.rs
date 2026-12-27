use crate::{
    auth::{Denied, SCOPES, Verifier},
    config::{AuthMode, Config},
    tools::Switchback,
};
use anyhow::{Context as _, Result};
use axum::{
    Json, Router,
    extract::{Request, State},
    http::{HeaderValue, StatusCode, header},
    middleware::{self, Next},
    response::{IntoResponse, Response},
    routing::get,
};
use governor::{DefaultKeyedRateLimiter, Quota, RateLimiter};
use rmcp::transport::streamable_http_server::{
    StreamableHttpServerConfig, StreamableHttpService, session::never::NeverSessionManager,
};
use serde_json::json;
use std::{num::NonZeroU32, sync::Arc, time::Duration};
use switchback_devices::DeviceHub;
use switchback_storage::{Repository, UserId};
use tower_http::{timeout::TimeoutLayer, trace::TraceLayer};

const MAX_BODY: usize = 1024 * 1024;

struct Gate {
    verifier: Verifier,
    limits: DefaultKeyedRateLimiter<UserId>,
    challenge: HeaderValue,
}

/// The whole HTTP service. It keeps no session, so any instance can answer any request.
pub fn router(config: &Config, repo: Arc<dyn Repository>, hub: Option<Arc<dyn DeviceHub>>) -> Result<Router> {
    let per_minute = NonZeroU32::new(config.requests_per_minute).context("REQUESTS_PER_MINUTE must be above 0")?;
    let metadata_url = format!("{}/.well-known/oauth-protected-resource/mcp", config.public_url);
    let gate = Arc::new(Gate {
        verifier: Verifier::new(config.auth.clone())?,
        limits: RateLimiter::keyed(Quota::per_minute(per_minute)),
        challenge: HeaderValue::from_str(&format!(
            "Bearer resource_metadata=\"{metadata_url}\", scope=\"{}\"",
            SCOPES.join(" ")
        ))?,
    });
    tokio::spawn(forget_idle(Arc::downgrade(&gate)));

    let host =
        config.public_url.split("://").nth(1).unwrap_or_default().split('/').next().unwrap_or_default().to_owned();
    let settings = StreamableHttpServerConfig::default()
        .with_legacy_session_mode(false)
        .with_json_response(true)
        .with_max_request_body_bytes(MAX_BODY)
        .with_allowed_hosts([host]);
    let handler = Switchback::new(repo.clone(), hub);
    let mcp =
        StreamableHttpService::new(move || Ok(handler.clone()), Arc::new(NeverSessionManager::default()), settings);

    let metadata = match &config.auth {
        AuthMode::OAuth { issuer, .. } => json!({
            "resource": format!("{}/mcp", config.public_url),
            "authorization_servers": [issuer],
            "scopes_supported": SCOPES,
            "bearer_methods_supported": ["header"],
        }),
        AuthMode::Local { .. } => {
            json!({ "resource": format!("{}/mcp", config.public_url), "authorization_servers": [] })
        }
    };
    let describe = get(move || std::future::ready(Json(metadata.clone())));

    Ok(Router::new()
        .route_service("/mcp", mcp)
        .route_layer(middleware::from_fn_with_state(gate, authenticate))
        .route("/.well-known/oauth-protected-resource", describe.clone())
        .route("/.well-known/oauth-protected-resource/mcp", describe)
        .route("/health/live", get(|| async { "ok" }))
        .route("/health/ready", get(ready).with_state(repo))
        .layer(middleware::map_response(protect))
        .layer(TimeoutLayer::with_status_code(StatusCode::GATEWAY_TIMEOUT, Duration::from_secs(30)))
        // Method, path, status and time only. Bodies and tokens are never logged.
        .layer(TraceLayer::new_for_http()))
}

/// Answers hold health data, so nothing may cache them or guess at their type.
async fn protect(mut response: Response) -> Response {
    let headers = response.headers_mut();
    headers.insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    headers.insert(header::X_CONTENT_TYPE_OPTIONS, HeaderValue::from_static("nosniff"));
    response
}

async fn authenticate(State(gate): State<Arc<Gate>>, mut request: Request, next: Next) -> Response {
    let token = request
        .headers()
        .get(header::AUTHORIZATION)
        .and_then(|v| v.to_str().ok())
        .and_then(|v| v.split_once(' '))
        .filter(|(scheme, _)| scheme.eq_ignore_ascii_case("bearer"))
        .map(|(_, token)| token.trim().to_owned());
    let verified = match token {
        Some(token) => gate.verifier.verify(&token).await,
        None => Err(Denied::Token),
    };
    match verified {
        Ok(principal) if gate.limits.check_key(&principal.user).is_err() => {
            (StatusCode::TOO_MANY_REQUESTS, [(header::RETRY_AFTER, "10")], "Too many requests. Try again shortly.")
                .into_response()
        }
        Ok(principal) => {
            request.extensions_mut().insert(principal);
            next.run(request).await
        }
        Err(Denied::Unavailable) => {
            (StatusCode::SERVICE_UNAVAILABLE, "Sign-in can't be checked right now.").into_response()
        }
        Err(denied) => {
            let status = if denied == Denied::Scope { StatusCode::FORBIDDEN } else { StatusCode::UNAUTHORIZED };
            (status, [(header::WWW_AUTHENTICATE, gate.challenge.clone())], "Sign in to use Switchback.").into_response()
        }
    }
}

async fn ready(State(repo): State<Arc<dyn Repository>>) -> StatusCode {
    match repo.ready().await {
        Ok(()) => StatusCode::OK,
        Err(error) => {
            tracing::error!(?error, "not ready");
            StatusCode::SERVICE_UNAVAILABLE
        }
    }
}

/// Drops rate-limit entries for people who have gone quiet, so memory stays flat.
async fn forget_idle(gate: std::sync::Weak<Gate>) {
    let mut every = tokio::time::interval(Duration::from_secs(300));
    loop {
        every.tick().await;
        let Some(gate) = gate.upgrade() else { return };
        gate.limits.retain_recent();
    }
}
