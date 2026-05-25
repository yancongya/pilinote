#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DESKTOP_DIR="$ROOT_DIR/apps/desktop"

OS_NAME="$(uname -s)"

if [[ "$OS_NAME" == "Darwin" ]]; then
  TARGET="mac"
elif [[ "$OS_NAME" == "Linux" ]]; then
  TARGET="linux"
else
  echo "[pack] unsupported shell host: $OS_NAME"
  echo "[pack] on Windows, run: pnpm --dir apps/desktop pack:win"
  exit 1
fi

echo "[pack] target platform: $TARGET"
echo "[pack] building docs launcher for $TARGET..."
bash "$ROOT_DIR/build-docs-binary.command" "$TARGET"

echo "[pack] building desktop installer for $TARGET..."
pnpm --dir "$DESKTOP_DIR" "pack:$TARGET"

echo "[pack] done. outputs at: $DESKTOP_DIR/dist"
