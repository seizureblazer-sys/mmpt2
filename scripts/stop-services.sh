#!/usr/bin/env bash
set -euo pipefail

pkill -f "tracking-service" 2>/dev/null || true
pkill -f "socket.io" 2>/dev/null || true
pkill -f "mini-services" 2>/dev/null || true

echo "Requested stop for known mini-service processes."
