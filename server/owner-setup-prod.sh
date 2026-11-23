#!/bin/bash
# Create the Loose Change Depot OWNER account in the PRODUCTION database (Vercel project loose-change-depot-play).
# Run on Jonathan's Mac, in Terminal:  bash server/owner-setup-prod.sh
# - Pulls the production env vars to a private temp file (mode 600), never prints them, deletes the file on exit.
# - Runs migrations (idempotent), then setup-owner.js, which prompts for username + password (hidden input).
# - setup-owner refuses to run once an owner exists. There is no web path that creates an owner.
set -euo pipefail
cd "$(dirname "$0")/.."
umask 077
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/link/.vercel"
printf '{"projectId":"prj_k1n6b4eA8lbS7SwkB1Uhwot41Zwy","orgId":"team_hFC49z3y5h3ur7wytGH1MC4N","projectName":"loose-change-depot-play"}' > "$TMP/link/.vercel/project.json"
vercel env pull "$TMP/prod.env" --environment production --cwd "$TMP/link" --yes >/dev/null 2>&1 || { echo "vercel env pull failed (run 'vercel login' first)"; exit 1; }
DBURL="$(grep -E '^DATABASE_URL=' "$TMP/prod.env" | head -1 | cut -d= -f2- | sed -e 's/^"//' -e 's/"$//')"
[ -n "$DBURL" ] || { echo "DATABASE_URL not found in production env"; exit 1; }
( cd server && [ -d node_modules ] || npm ci --silent )
DATABASE_URL="$DBURL" node server/migrate.js
LCD_STORE=postgres DATABASE_URL="$DBURL" node server/setup-owner.js
echo "Done. Open https://play.loosechangedepot.getlanternline.com and sign in."
