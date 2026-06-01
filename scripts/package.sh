#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(node -p "require('$ROOT/package.json').version")"
OUT="$ROOT/releases/quick-clip-v${VERSION}.zip"

cd "$ROOT"
npm run build

mkdir -p releases
rm -f "$OUT"
(cd dist && zip -r "$OUT" . \
  -x '*.DS_Store' \
  -x '__MACOSX/*')

echo "Created: $OUT"
unzip -l "$OUT" | head -15
