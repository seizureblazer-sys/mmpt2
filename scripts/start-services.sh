#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
START_SCRIPT="$ROOT_DIR/.zscripts/mini-services-start.sh"

if [[ ! -x "$START_SCRIPT" ]]; then
  chmod +x "$START_SCRIPT" 2>/dev/null || true
fi

if [[ ! -f "$START_SCRIPT" ]]; then
  echo "mini-services start script not found: $START_SCRIPT" >&2
  exit 1
fi

exec bash "$START_SCRIPT"
