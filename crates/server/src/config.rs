use anyhow::{Context, Result, bail};
use std::{env, net::SocketAddr};

/// Everything the server needs, read once at start so a bad setting fails right away.
#[derive(Clone)]
pub struct Config {
    pub bind: SocketAddr,
    /// Where people reach the server, such as https://mcp.example.com
    pub public_url: String,
    pub database_url: Option<String>,
    pub database_connections: u32,
    pub auth: AuthMode,
    pub requests_per_minute: u32,
    /// The Open Wearables server that holds device sign-ins
    pub hub: Option<Hub>,
}

impl std::fmt::Debug for Config {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        // never the database address, which holds a password
        write!(f, "Config({}, {}, {:?}, {:?})", self.bind, self.public_url, self.auth, self.hub)
    }
}

#[derive(Clone)]
pub struct Hub {
    pub url: String,
    pub key: String,
}

impl std::fmt::Debug for Hub {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "Hub({})", self.url) // never the key
    }
}

#[derive(Clone)]
pub enum AuthMode {
    /// Tokens signed by an OAuth provider
    OAuth { issuer: String, jwks_url: String, audience: String },
    /// One fixed token on this computer only
    Local { token: String },
}

impl std::fmt::Debug for AuthMode {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::OAuth { issuer, .. } => write!(f, "OAuth({issuer})"),
            Self::Local { .. } => write!(f, "Local"), // never the token
        }
    }
}

impl Config {
    pub fn from_env() -> Result<Self> {
        let bind: SocketAddr =
            var("BIND").unwrap_or_else(|| "127.0.0.1:8080".into()).parse().context("BIND isn't an address")?;
        let public_url = var("PUBLIC_URL").unwrap_or_else(|| format!("http://{bind}")).trim_end_matches('/').to_owned();
        let auth = match (var("OAUTH_ISSUER"), var("LOCAL_TOKEN")) {
            (Some(issuer), None) => AuthMode::OAuth {
                jwks_url: secure(var("OAUTH_JWKS_URL").context("OAUTH_JWKS_URL is needed with OAUTH_ISSUER")?)?,
                audience: var("OAUTH_AUDIENCE").unwrap_or_else(|| format!("{public_url}/mcp")),
                issuer,
            },
            (None, Some(token)) => {
                if !bind.ip().is_loopback() {
                    bail!("LOCAL_TOKEN only works on 127.0.0.1. Set OAUTH_ISSUER for a server others can reach");
                }
                if token.len() < 16 {
                    bail!("LOCAL_TOKEN needs at least 16 characters");
                }
                AuthMode::Local { token }
            }
            (Some(_), Some(_)) => bail!("Set OAUTH_ISSUER or LOCAL_TOKEN, not both"),
            (None, None) => bail!("Set OAUTH_ISSUER, or LOCAL_TOKEN to try it on this computer"),
        };
        if matches!(auth, AuthMode::OAuth { .. }) && !public_url.starts_with("https://") {
            bail!("PUBLIC_URL must start with https:// when people sign in");
        }
        let hub = match (var("OPEN_WEARABLES_URL"), var("OPEN_WEARABLES_KEY")) {
            (Some(url), Some(key)) => Some(Hub { url, key }),
            (None, None) => None,
            _ => bail!("Set both OPEN_WEARABLES_URL and OPEN_WEARABLES_KEY, or neither"),
        };
        Ok(Self {
            hub,
            bind,
            public_url,
            database_url: var("DATABASE_URL"),
            database_connections: number("DATABASE_CONNECTIONS", 10)?,
            auth,
            requests_per_minute: number("REQUESTS_PER_MINUTE", 120)?,
        })
    }
}

/// Anyone able to change the keys on their way here could sign in as anybody.
fn secure(jwks_url: String) -> Result<String> {
    let url = reqwest::Url::parse(&jwks_url).context("OAUTH_JWKS_URL isn't a web address")?;
    let here = matches!(url.host_str(), Some("localhost" | "127.0.0.1" | "[::1]"));
    if url.scheme() != "https" && !(here && url.scheme() == "http") {
        bail!("OAUTH_JWKS_URL must start with https://");
    }
    Ok(jwks_url)
}

fn var(name: &str) -> Option<String> {
    env::var(name).ok().filter(|v| !v.is_empty())
}

fn number(name: &str, default: u32) -> Result<u32> {
    let value = var(name).map_or(Ok(default), |v| v.parse()).with_context(|| format!("{name} isn't a number"))?;
    if value == 0 {
        bail!("{name} must be above 0");
    }
    Ok(value)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sign_in_keys_need_a_secure_address() {
        let ok = |url: &str| secure(url.into()).is_ok();
        assert!(ok("https://id.test/jwks") && ok("http://localhost:9000/jwks") && ok("http://[::1]/jwks"));
        assert!(!ok("http://id.test/jwks") && !ok("http://localhost.evil.test/jwks") && !ok("file:///jwks"));
    }

    #[test]
    fn printing_the_settings_shows_no_secrets() {
        let config = Config {
            bind: SocketAddr::from(([127, 0, 0, 1], 8080)),
            public_url: "http://127.0.0.1:8080".into(),
            database_url: Some("postgres://me:hidden@db/x".into()),
            database_connections: 1,
            auth: AuthMode::Local { token: "hidden".into() },
            requests_per_minute: 1,
            hub: Some(Hub { url: "https://hub.test".into(), key: "hidden".into() }),
        };
        assert!(!format!("{config:?}").contains("hidden"));
    }
}
