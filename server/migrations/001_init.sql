-- Loose Change Depot: production schema (Neon Postgres). Applied by `node server/migrate.js` (idempotent, tracked in lcd_migrations).
-- Times are epoch milliseconds (bigint), matching the local JSON store. Photos live in a PRIVATE Vercel Blob store; only keys are here.
CREATE TABLE IF NOT EXISTS users (
  id         text PRIMARY KEY,
  username   text NOT NULL UNIQUE,
  google_sub text UNIQUE,                 -- Google's stable subject id (accounts link by this, never by email alone)
  role       text NOT NULL CHECK (role IN ('owner', 'member')),
  status     text NOT NULL CHECK (status IN ('pending', 'approved', 'rejected', 'revoked')),
  created_at bigint NOT NULL,
  data       jsonb NOT NULL               -- displayName, email, provider, passHash (scrypt), decidedAt/By, lastLoginAt
);
CREATE UNIQUE INDEX IF NOT EXISTS one_owner ON users ((role)) WHERE role = 'owner';
CREATE TABLE IF NOT EXISTS sessions (
  id         text PRIMARY KEY,            -- sha256 of the cookie value (the raw token is never stored)
  user_id    text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at bigint NOT NULL,
  data       jsonb NOT NULL               -- csrf, remember, createdAt, lastSeen, renewedAt, ua
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id);
CREATE TABLE IF NOT EXISTS bays (
  id      text PRIMARY KEY,               -- whole-bay target, e.g. G1-W-B01-ALL
  rev     integer NOT NULL,               -- optimistic concurrency (409 on mismatch)
  seq     bigint NOT NULL,                -- change cursor for polling
  current text                            -- current version id, NULL = original/placeholder
);
CREATE TABLE IF NOT EXISTS versions (
  id          text PRIMARY KEY,
  bay_id      text NOT NULL,
  blob_key    text NOT NULL,              -- <sha256>.webp in the private Blob store (under bays/)
  uploaded_at bigint NOT NULL,
  deleted_at  bigint,                     -- retention soft delete (restorable during the grace period)
  data        jsonb NOT NULL              -- width, height, bytes, sha256, fit, rails, note, uploadedBy, type
);
CREATE INDEX IF NOT EXISTS versions_bay ON versions (bay_id, uploaded_at DESC);
CREATE TABLE IF NOT EXISTS audit (
  id     text PRIMARY KEY,
  at     bigint NOT NULL,
  action text NOT NULL,
  actor  text,
  bay_id text,
  data   jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS audit_at ON audit (at DESC);
CREATE TABLE IF NOT EXISTS oauth_states (
  id         text PRIMARY KEY,            -- sha256(state); single use, 10-minute expiry
  expires_at bigint NOT NULL,
  data       jsonb NOT NULL               -- nonce, PKCE verifier, sha256(binding cookie), link user
);
CREATE TABLE IF NOT EXISTS meta (
  key   text PRIMARY KEY,                 -- 'cursor', 'settings'
  value jsonb NOT NULL
);
CREATE TABLE IF NOT EXISTS rate_limits (
  key          text PRIMARY KEY,          -- '<limit name>:<ip or user>'
  window_start bigint NOT NULL,
  count        integer NOT NULL
);
