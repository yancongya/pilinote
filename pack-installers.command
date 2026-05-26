#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DESKTOP_DIR="$ROOT_DIR/apps/desktop"
echo "[pack] building desktop installer for current platform..."
pnpm --dir "$DESKTOP_DIR" pack:current

echo "[pack] done. outputs at: $DESKTOP_DIR/dist"
