# Sign-in setup (Google; Facebook notes)

> Legacy reference only. The current Loose Change Depot app has open access: sign-in, sign-up, Google OAuth, and account management are disabled. The instructions below do not apply to the running app; existing account records are retained but ignored.

## How it works (already built)
- "Continue with Google" → `/api/auth/google/start` → Google → `/api/auth/google/callback`.
- Authorization-code flow with **PKCE (S256)**, a random **state** (single use, 10 minutes, stored server-side and bound to
  an HttpOnly SameSite=Lax cookie in the same browser), and a **nonce** checked inside the ID token.
- The ID token is verified: RS256 signature with Google's published keys (JWKS), issuer, audience (client ID), expiry,
  nonce, and `email_verified`. Accounts are linked by Google's stable `sub`, never by email alone.
- Google's access/refresh tokens are **discarded immediately** — nothing from Google except sub/email/name is stored.
- A new Google user becomes a **pending request**; Google sign-in alone grants nothing. The owner approves / rejects /
  revokes / deletes in Menu → Accounts. The owner account is only created by `node server/setup-owner.js`.
- The redirect target after sign-in is always `/` (no open redirects).
- Tests without real credentials: `node server/test/oidc-test.js` runs a local mock provider (the override is refused
  when `NODE_ENV=production` or on Vercel).

## Google Cloud steps (Jonathan, ~10 minutes)
1. Go to https://console.cloud.google.com/ → create a project, e.g. "Loose Change Depot".
2. **Google Auth Platform → Branding**: app name "Loose Change Depot", your support email, developer contact email.
   (No logo needed; adding a logo triggers brand verification.)
3. **Audience**: User type **External**. While "Testing", only test users you add (max 100) can sign in — fine to start;
   switch to "In production" when coworkers join. Using only `openid`, `email`, `profile` (non-sensitive) does not need
   Google's app verification.
4. **Data access**: add scopes `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile`.
5. **Clients → Create client → Web application**, name "LCD web". Authorized redirect URIs:
   - `https://play.loosechangedepot.getlanternline.com/api/auth/google/callback` (production)
   - `http://localhost:4180/api/auth/google/callback` (optional, local testing on the Mac)
   Google does not allow plain-http LAN addresses (like `http://10.0.0.77:4180`), so on the phone-over-Wi-Fi setup use
   password sign-in; Google works on the real https domain.
6. Copy the **Client ID** and **Client secret**. Put them in Vercel → Project `loose-change-depot-play` → Settings →
   Environment Variables as `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (mark the secret Sensitive), plus
   `LCD_PUBLIC_URL=https://play.loosechangedepot.getlanternline.com`. Never paste them into chat or commit them.
7. Local test (optional): `GOOGLE_CLIENT_ID=… GOOGLE_CLIENT_SECRET=… LCD_PUBLIC_URL=http://localhost:4180 node server/server.js`, open http://localhost:4180.

## Facebook Login (investigated, not implemented)
Needs a Meta developer account, a Meta app with the Facebook Login product, a public privacy-policy URL, a user
data-deletion URL/callback, and the app switched to Live mode (business verification may be requested). Facebook's web
login is OAuth 2.0 without standard OpenID Connect ID tokens (the OIDC "Limited Login" is for iOS apps), so it would need
its own verification path. Recommendation: skip unless a coworker can't use Google; the account model already supports
another provider (`provider` + provider subject on the user).
