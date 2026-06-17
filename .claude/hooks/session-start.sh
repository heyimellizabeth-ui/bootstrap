#!/bin/bash
# SessionStart hook for Claude Code on the web.
# Installs Node dependencies so linters and tests work in fresh remote
# containers. Synchronous, idempotent, non-interactive.
set -euo pipefail

# Only run in remote (Claude Code on the web) sessions.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"

echo "[session-start] Installing Node dependencies (npm install)..."
npm install

echo "[session-start] Done."
