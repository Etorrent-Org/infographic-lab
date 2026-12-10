#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
ET=${1:?Indiquer le chemin du clone ET prive}
REV=$(cat docs/ET-REVISION)
V=src/vendor/et-design-system
mkdir -p "$V/react"
for f in styles.css tokens.css foundations.css components.css zen-glass.css; do git -C "$ET" show "$REV:src/$f" > "$V/$f"; done
git -C "$ET" show "$REV:src/react/index.mjs" >"$V/react/index.mjs"
git -C "$ET" show "$REV:src/react/index.d.ts" >"$V/react/index.d.mts"
printf '%s\n' "$REV" >"$V/SOURCE_REVISION"
