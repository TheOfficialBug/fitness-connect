/* Your own Garmin connector. One person: whoever holds PASSWORD. Setup is in README.md. */
import { OAuthProvider, AuthorizationError, CimdFetchError } from '@cloudflare/workers-oauth-provider';
import { mcp } from './tools.js';

const TRIES = 10, WAIT = 900; // ten wrong passwords pause sign-in for 15 minutes
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const page = (body, status = 200, headers = new Headers()) => {
  headers.set('Content-Type', 'text/html; charset=utf-8'); headers.set('Cache-Control', 'no-store'); headers.set('X-Content-Type-Options', 'nosniff'); headers.set('Referrer-Policy', 'no-referrer');
  if (!headers.has('Content-Security-Policy')) headers.set('Content-Security-Policy', "frame-ancestors 'none'"); headers.set('X-Frame-Options', 'DENY');
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Switchback</title><style>body{background:#0e0f11;color:#fff;font:17px/1.5 system-ui,sans-serif;margin:0;display:grid;min-height:100vh;place-items:center}main{width:min(92vw,430px);background:#191b1e;border-radius:28px 28px 28px 8px;padding:28px;box-sizing:border-box;margin:16px 0}h1{font-size:26px;line-height:1.2;margin:0 0 10px}p{color:#a9aeb6;margin:0 0 14px}b{color:#fff}code{color:#6be0ff;overflow-wrap:anywhere}label{display:grid;gap:6px;margin:0 0 16px}input{font:inherit;color:#fff;background:#2b2e33;border:1px solid #747a84;border-radius:12px;padding:11px 14px}button{font:inherit;font-weight:600;border:1px solid #747a84;background:none;color:#fff;border-radius:22px;padding:10px 20px;cursor:pointer}button.go{background:#6be0ff;color:#0e0f11;border-color:#6be0ff}.err{color:#ff6f96}:focus-visible{outline:3px solid #6be0ff;outline-offset:2px}</style><main>${body}</main></html>`, { status, headers });
};
const passwordReady = env => { const p = String(env.PASSWORD || ''); return p.length >= 12 && p !== 'make-up-a-password'; };
const keyReady = env => { const k = String(env.GARMIN_KEY || '').trim(); return !!k && k !== 'paste-your-garmin-key'; };
async function same(a, b) { // compares digests, so timing says nothing about the password
  const h = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), [x, y] = await Promise.all([h(a), h(b)]); let d = 0; for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i]; return d === 0;
}
const allowed = uri => { try { const u = new URL(uri); return ['claude.ai', 'claude.com'].includes(u.hostname) ? u.protocol === 'https:' : ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname); } catch { return false; } };

function form(d, handle, error) {
  return `<h1>Connect ${esc(d.clientName)} to your Garmin?</h1><p>It will be able to read your health and workout data. It can’t change anything. Access goes to <b>${esc(d.redirectHost)}</b>.</p>${d.redirectIsLoopback ? '<p class="err">This sends access to an app on your computer. Continue only if you just started connecting from it.</p>' : ''}${error ? `<p class="err" role="alert">${error}</p>` : ''}
  <form method="post"><input type="hidden" name="handle" value="${esc(handle)}"><label>The password you made up when you set this up<input type="password" name="password" autocomplete="current-password" autofocus></label><button class="go" name="decision" value="approve">Connect</button> <button name="decision" value="deny">Cancel</button></form>`;
}
async function show(request, env, authRequest, error) {
  const o = env.OAUTH_PROVIDER, d = await o.describeConsent(authRequest);
  if (!allowed(authRequest.redirectUri)) return page('<h1>This app can’t connect</h1><p>Only Claude can use this connector.</p>', 400);
  const c = await o.beginConsent(authRequest); return page(form(d, c.handle, error), error ? 401 : 200, new Headers(c.headers));
}
async function authorize(request, env) {
  if (!passwordReady(env)) return page('<h1>Choose a password first</h1><p>In Cloudflare, open this Worker, then Settings, then Variables and Secrets. Set <code>PASSWORD</code> to something of at least 12 characters, then try again.</p>', 503);
  const o = env.OAUTH_PROVIDER;
  try {
    if (request.method === 'GET') return await show(request, env, await o.parseAuthRequest(request));
    if (request.method !== 'POST') return page('<h1>Not found</h1>', 405);
    const f = await request.formData(), handle = String(f.get('handle'));
    if (f.get('decision') !== 'approve') { const d = await o.denyConsent(request, handle); return new Response(null, { status: 302, headers: d.headers }); }
    const n = +(await env.OAUTH_KV.get('switchback:tries')) || 0;
    if (n >= TRIES) return page('<h1>Too many tries</h1><p>Wait 15 minutes, then connect again from Claude.</p>', 429);
    const good = await same(String(f.get('password') || ''), String(env.PASSWORD));
    if (!good) await env.OAUTH_KV.put('switchback:tries', String(n + 1), { expirationTtl: WAIT }).catch(() => {});
    if (!good) return await show(request, env, await o.parseAuthRequest(new Request(request.url)), 'That password isn’t right. Try again.');
    const a = await o.approveConsent(request, handle, { scope: ['garmin:read'] });
    if (!allowed(a.request.redirectUri)) return page('<h1>This app can’t connect</h1><p>Only Claude can use this connector.</p>', 400);
    const { redirectTo } = await o.completeAuthorization({ request: a.request, userId: 'owner', metadata: {}, scope: ['garmin:read'], props: { owner: true } });
    a.headers.set('Location', redirectTo); return new Response(null, { status: 302, headers: a.headers });
  } catch (e) {
    if (e instanceof AuthorizationError && e.redirectTo && allowed(e.redirectTo)) return Response.redirect(e.redirectTo, 302);
    if (e instanceof AuthorizationError || e instanceof CimdFetchError) return page('<h1>That didn’t work</h1><p>This page may have expired. Go back to Claude and connect again.</p>', 400);
    throw e;
  }
}
const pages = {
  async fetch(request, env) {
    const u = new URL(request.url);
    if (u.pathname === '/authorize') return authorize(request, env);
    if (u.pathname !== '/') return page('<h1>Nothing here</h1>', 404);
    const ready = passwordReady(env) && keyReady(env);
    return page(ready ? `<h1>Your connector is running</h1><p>In Claude, open Settings, then Connectors, then Add custom connector. Name it <b>Switchback</b> and enter this address:</p><p><code>${esc(u.origin)}/mcp</code></p><p>Claude then asks for the password you made up.</p>`
      : `<h1>Almost there</h1><p>In Cloudflare, open this Worker, then Settings, then Variables and Secrets, and set:</p><p>${keyReady(env) ? '' : '<code>GARMIN_KEY</code> to your Garmin key.<br>'}${passwordReady(env) ? '' : '<code>PASSWORD</code> to a password of at least 12 characters.'}</p>`);
  }
};

const made = new Map(); // the address isn't known until it's deployed, so the provider is made per address
function provider(origin) {
  if (!made.has(origin)) { if (made.size > 8) made.clear(); made.set(origin, new OAuthProvider({
    apiRoute: '/mcp', apiHandler: mcp, defaultHandler: pages, authorizeEndpoint: '/authorize', tokenEndpoint: '/token', clientRegistrationEndpoint: '/register', clientIdMetadataDocumentEnabled: true,
    scopesSupported: ['garmin:read', 'offline_access'], requiredScopes: ['garmin:read'], resourceMetadata: { resource: origin + '/mcp', authorization_servers: [origin] },
    clientRegistrationTTL: 7776000, refreshTokenTTL: 7776000, refreshTokenIdleTTL: 7776000
  })); }
  return made.get(origin);
}
export default { fetch: (request, env, ctx) => provider(new URL(request.url).origin).fetch(request, env, ctx) };
