#!/usr/bin/env bash
set -euo pipefail

ps -ef | grep -E "tracking-service|mini-services|socket.io" | grep -v grep || true
