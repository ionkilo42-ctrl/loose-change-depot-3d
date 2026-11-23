#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
port=4180

if ! command -v lsof >/dev/null 2>&1; then
  echo "Cannot check whether port ${port} is occupied: lsof is required." >&2
  exit 1
fi

listeners="$(lsof -nP -iTCP:"${port}" -sTCP:LISTEN 2>/dev/null || true)"
if [[ -n "${listeners}" ]]; then
  echo "Port ${port} is already occupied; refusing to start a second preview." >&2
  printf '%s\n' "${listeners}" >&2
  exit 1
fi

node22="${HOME}/.nvm/versions/node/v22.22.0/bin/node"
if [[ -x "${node22}" ]]; then
  export LCD_NODE_BINARY="${node22}"
elif command -v node >/dev/null 2>&1; then
  export LCD_NODE_BINARY="$(command -v node)"
else
  echo "Node.js is not on PATH and ${node22} is missing. Install Node 20+ or set LCD_NODE_BINARY." >&2
  exit 1
fi
export PATH="$(dirname "${LCD_NODE_BINARY}"):${PATH}"
cd "${root}"
exec python3 "${root}/dev_server.py" --port "${port}"
