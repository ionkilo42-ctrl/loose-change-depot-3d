#!/bin/sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
magick montage "$ROOT"/src/assets/bread-segments/bread-loaf-*.png \
  -background none -geometry 224x224+16+16 -tile 8x4 \
  "$ROOT"/src/bread-package-atlas.png
