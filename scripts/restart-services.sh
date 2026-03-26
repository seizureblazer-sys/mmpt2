#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

bash "$ROOT_DIR/scripts/stop-services.sh"
sleep 1
bash "$ROOT_DIR/scripts/start-services.sh"
