#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DESKTOP_DIR="$ROOT_DIR/apps/desktop"
TARGET="aarch64-apple-darwin"

if [[ "$(uname -s)" != "Darwin" ]]; then
  echo "Error: macOS bundles can only be built on macOS." >&2
  exit 1
fi

for cmd in node npm rustc cargo xcode-select; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "Error: '$cmd' is required. Install Node.js (>=22.12), Rust (>=1.94 via https://rustup.rs), and Xcode Command Line Tools." >&2
    exit 1
  fi
done

if command -v rustup >/dev/null 2>&1; then
  if ! rustup target list --installed | grep -qx "$TARGET"; then
    echo "Adding Rust target $TARGET..."
    rustup target add "$TARGET"
  fi
fi

cd "$DESKTOP_DIR"
npm ci --no-audit --no-fund
npm run build:mac

VERSION="$(node -p "require('./package.json').version")"
echo ""
echo "Build complete:"
echo "  .app: $ROOT_DIR/target/$TARGET/release/bundle/macos/Termoso.app"
echo "  .dmg: $ROOT_DIR/target/$TARGET/release/bundle/dmg/Termoso_${VERSION}_aarch64.dmg"
echo ""
echo "Note: This build uses ad-hoc signing. If Gatekeeper blocks opening it after download, run:"
echo "  xattr -cr /Applications/Termoso.app"
