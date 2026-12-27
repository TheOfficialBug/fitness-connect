//! Turns a bearer token into a [`Principal`]. The server never sees a password: people sign in
//! with the OAuth provider, and this checks the token's signature, issuer, audience and expiry.

use crate::config::AuthMode;
use jsonwebtoken::{Algorithm, DecodingKey, Validation, decode, decode_header, jwk::JwkSet};
use serde::Deserialize;
use std::time::{Duration, Instant};
use switchback_storage::UserId;
use tokio::sync::RwLock;

const READ: &str = "switchback:read";
const WRITE: &str = "switchback:write";
pub const SCOPES: [&str; 2] = [READ, WRITE];

/// Only signatures from a private key. A shared-secret algorithm here would let a public key forge tokens.
const ALGORITHMS: [Algorithm; 4] = [Algorithm::RS256, Algorithm::PS256, Algorithm::ES256, Algorithm::EdDSA];
const KEYS_FRESH_FOR: Duration = Duration::from_secs(3600);
/// Unknown key ids can't make the server hammer the provider.
const MIN_REFRESH_GAP: Duration = Duration::from_secs(30);

#[derive(Debug, Clone)]
pub struct Principal {
    pub user: UserId,
    pub can_write: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Denied {
    /// Missing, expired or not meant for this server
    Token,
    /// Valid, but without permission to read
    Scope,
    /// The provider's keys can't be reached
    Unavailable,
}

pub struct Verifier {
    mode: AuthMode,
    http: reqwest::Client,
    keys: RwLock<Cache>,
}

#[derive(Default)]
struct Cache {
    keys: Option<Keys>,
    /// The last try, whether or not it worked
    tried: Option<Instant>,
    failed: bool,
}

struct Keys {
    set: JwkSet,
    fetched: Instant,
}

#[derive(Deserialize)]
struct Claims {
    sub: String,
    #[serde(default)]
    scope: String,
}

impl Verifier {
    pub fn new(mode: AuthMode) -> anyhow::Result<Self> {
        let http = reqwest::Client::builder()
            .timeout(Duration::from_secs(5))
            .redirect(reqwest::redirect::Policy::none()) // keys come only from the address in the settings
            .build()?;
        Ok(Self { mode, http, keys: RwLock::default() })
    }

    pub async fn verify(&self, token: &str) -> Result<Principal, Denied> {
        match &self.mode {
            AuthMode::Local { token: expected } => {
                let user = UserId::new("local").filter(|_| constant_time_eq(token.as_bytes(), expected.as_bytes()));
                user.map(|user| Principal { user, can_write: true }).ok_or(Denied::Token)
            }
            AuthMode::OAuth { issuer, jwks_url, audience } => {
                let header = decode_header(token).map_err(|_| Denied::Token)?;
                if !ALGORITHMS.contains(&header.alg) {
                    return Err(Denied::Token);
                }
                let key = self.key(&header.kid.ok_or(Denied::Token)?, jwks_url).await?;
                let mut rules = Validation::new(header.alg);
                rules.set_issuer(&[issuer]);
                rules.set_audience(&[audience]);
                rules.set_required_spec_claims(&["exp", "iss", "aud", "sub"]);
                rules.validate_nbf = true;
                let claims = decode::<Claims>(token, &key, &rules).map_err(|_| Denied::Token)?.claims;
                let has = |wanted: &str| claims.scope.split(' ').any(|s| s == wanted);
                if !has(READ) {
                    return Err(Denied::Scope);
                }
                let can_write = has(WRITE);
                Ok(Principal { user: UserId::new(claims.sub).ok_or(Denied::Token)?, can_write })
            }
        }
    }

    async fn key(&self, id: &str, url: &str) -> Result<DecodingKey, Denied> {
        let find = |keys: &Keys| keys.set.find(id).and_then(|k| DecodingKey::from_jwk(k).ok());
        if let Some(keys) = self.keys.read().await.keys.as_ref()
            && keys.fetched.elapsed() < KEYS_FRESH_FOR
            && let Some(key) = find(keys)
        {
            return Ok(key);
        }
        let mut cache = self.keys.write().await;
        // Another request may have refreshed while this one waited.
        // Failed tries count too, or an outage would make every request wait in line for the provider.
        if cache.tried.is_none_or(|t| t.elapsed() > MIN_REFRESH_GAP) {
            let fetched = self.fetch(url).await;
            cache.tried = Some(Instant::now());
            cache.failed = fetched.is_err();
            match fetched {
                Ok(set) => cache.keys = Some(Keys { set, fetched: Instant::now() }),
                Err(error) => tracing::error!(%error, "couldn't refresh sign-in keys"),
            }
        }
        // Known keys keep working through a short outage.
        let missing = if cache.failed { Denied::Unavailable } else { Denied::Token };
        cache.keys.as_ref().and_then(find).ok_or(missing)
    }

    async fn fetch(&self, url: &str) -> reqwest::Result<JwkSet> {
        self.http.get(url).send().await?.error_for_status()?.json().await
    }
}

fn constant_time_eq(a: &[u8], b: &[u8]) -> bool {
    a.len() == b.len() && a.iter().zip(b).fold(0, |diff, (x, y)| diff | (x ^ y)) == 0
}
