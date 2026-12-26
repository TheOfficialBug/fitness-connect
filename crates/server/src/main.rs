use anyhow::{Context, Result};
use std::sync::Arc;
use switchback_devices::{DeviceHub, OpenWearables};
use switchback_server::{config::Config, http};
use switchback_storage::{Memory, Postgres, Repository};
use tracing_subscriber::EnvFilter;

#[tokio::main]
async fn main() -> Result<()> {
    let filter = EnvFilter::try_from_default_env().unwrap_or_else(|_| "info,tower_http=debug".into());
    tracing_subscriber::fmt().json().with_env_filter(filter).init();

    let config = Config::from_env()?;
    let repo: Arc<dyn Repository> = match &config.database_url {
        Some(url) => {
            Arc::new(Postgres::connect(url, config.database_connections).await.context("couldn't open the database")?)
        }
        None if config.bind.ip().is_loopback() => {
            tracing::warn!("DATABASE_URL isn't set, so data is lost on restart");
            Arc::new(Memory::default())
        }
        None => anyhow::bail!("DATABASE_URL is needed for a server others can reach"),
    };
    let hub = match &config.hub {
        Some(h) => {
            Some(Arc::new(OpenWearables::new(&h.url, h.key.clone()).map_err(anyhow::Error::msg)?) as Arc<dyn DeviceHub>)
        }
        None => None,
    };
    let app = http::router(&config, repo, hub)?;
    let listener = tokio::net::TcpListener::bind(config.bind).await?;
    tracing::info!(address = %config.bind, url = %config.public_url, "listening");
    axum::serve(listener, app).with_graceful_shutdown(stopped()).await?;
    Ok(())
}

async fn stopped() {
    let interrupt = async { tokio::signal::ctrl_c().await.ok() };
    #[cfg(unix)]
    let terminate = async {
        match tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate()) {
            Ok(mut signal) => {
                signal.recv().await;
            }
            Err(_) => std::future::pending().await,
        }
    };
    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();
    tokio::select! { _ = interrupt => {}, () = terminate => {} }
}
