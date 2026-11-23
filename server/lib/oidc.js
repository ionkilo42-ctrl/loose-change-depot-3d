'use strict';
// Google sign-in: OpenID Connect authorization-code flow with PKCE (S256), state and nonce. Only the ID token is used,
// to learn WHO the person is (sub, email). Google's access/refresh tokens are never stored or logged.
// ID token checks: RS256 signature against Google's JWKS, iss, aud (+azp), exp/iat with 60 s skew, nonce, email_verified.
const crypto = require('crypto');

const GOOGLE = {
  auth: 'https://accounts.google.com/o/oauth2/v2/auth',
  token: 'https://oauth2.googleapis.com/token',
  jwks: 'https://www.googleapis.com/oauth2/v3/certs',
  issuers: ['https://accounts.google.com', 'accounts.google.com'],
};
const b64urlJson = (s) => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));

class GoogleOidc {
  // Enabled only when GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and LCD_PUBLIC_URL are all set.
  // Endpoint overrides exist ONLY for the automated test (LCD_OIDC_TEST=1) and are refused in production / on Vercel.
  static fromEnv(env) {
    if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET || !env.LCD_PUBLIC_URL) return null;
    const base = String(env.LCD_PUBLIC_URL).replace(/\/+$/, '');
    if (!/^https:\/\/[^/]+$/.test(base) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)) throw new Error('LCD_PUBLIC_URL must be https://<host> (or http://localhost for development)');
    let ep = GOOGLE;
    if (env.LCD_OIDC_TEST === '1') {
      if (env.NODE_ENV === 'production' || env.VERCEL) throw new Error('LCD_OIDC_TEST is not allowed in production');
      ep = { auth: env.LCD_OIDC_TEST_AUTH, token: env.LCD_OIDC_TEST_TOKEN, jwks: env.LCD_OIDC_TEST_JWKS, issuers: [env.LCD_OIDC_TEST_ISSUER] };
    }
    return new GoogleOidc({ clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET, redirectUri: base + '/api/auth/google/callback', ep });
  }
  constructor(o) { Object.assign(this, o); this.keys = null; this.keysAt = 0; }
  authUrl({ state, nonce, challenge }) {
    const q = new URLSearchParams({ client_id: this.clientId, redirect_uri: this.redirectUri, response_type: 'code', scope: 'openid email profile',
      state, nonce, code_challenge: challenge, code_challenge_method: 'S256', prompt: 'select_account' });
    return this.ep.auth + '?' + q.toString();
  }
  async exchangeAndVerify({ code, verifier, nonce }) {
    const r = await fetch(this.ep.token, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' }, signal: AbortSignal.timeout(10000),
      body: new URLSearchParams({ code, client_id: this.clientId, client_secret: this.clientSecret, redirect_uri: this.redirectUri, grant_type: 'authorization_code', code_verifier: verifier }) });
    const tok = await r.json().catch(() => ({}));
    if (!r.ok || typeof tok.id_token !== 'string') throw new Error('token exchange failed (' + r.status + ')');
    const idToken = tok.id_token; // tok.access_token / tok.refresh_token are deliberately dropped here
    return this.verifyIdToken(idToken, nonce);
  }
  async jwk(kid) {
    const fresh = Date.now() - this.keysAt < 3600e3;
    if (!this.keys || !fresh || !this.keys.some((k) => k.kid === kid)) {
      const r = await fetch(this.ep.jwks, { signal: AbortSignal.timeout(10000) });
      if (!r.ok) throw new Error('JWKS fetch failed');
      const j = await r.json(); this.keys = Array.isArray(j.keys) ? j.keys : []; this.keysAt = Date.now();
    }
    return this.keys.find((k) => k.kid === kid && k.kty === 'RSA');
  }
  async verifyIdToken(jwt, nonce) {
    const parts = String(jwt).split('.');
    if (parts.length !== 3) throw new Error('malformed ID token');
    const header = b64urlJson(parts[0]), claims = b64urlJson(parts[1]);
    if (header.alg !== 'RS256' || !header.kid) throw new Error('unexpected ID token algorithm');
    const jwk = await this.jwk(header.kid); if (!jwk) throw new Error('unknown signing key');
    const ok = crypto.verify('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), crypto.createPublicKey({ key: jwk, format: 'jwk' }), Buffer.from(parts[2], 'base64url'));
    if (!ok) throw new Error('bad ID token signature');
    const now = Math.floor(Date.now() / 1000), skew = 60;
    if (!this.ep.issuers.includes(claims.iss)) throw new Error('bad issuer');
    const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!aud.includes(this.clientId) || (aud.length > 1 && claims.azp !== this.clientId)) throw new Error('bad audience');
    if (typeof claims.exp !== 'number' || claims.exp < now - skew) throw new Error('ID token expired');
    if (typeof claims.iat !== 'number' || claims.iat > now + skew) throw new Error('ID token issued in the future');
    if (!nonce || typeof claims.nonce !== 'string' || !safeEq(claims.nonce, nonce)) throw new Error('nonce mismatch');
    if (claims.email_verified !== true && claims.email_verified !== 'true') throw new Error('email not verified');
    if (typeof claims.sub !== 'string' || !claims.sub || claims.sub.length > 255) throw new Error('missing subject');
    return { sub: claims.sub, email: String(claims.email || '').slice(0, 254), name: String(claims.name || '').slice(0, 60) };
  }
}
function safeEq(a, b) { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); }
module.exports = { GoogleOidc };
