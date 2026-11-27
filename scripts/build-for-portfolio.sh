#!/usr/bin/env bash
# Copies this site into the portfolio repo as <portfolio>/PrinceNeonArt/
# so it is served at https://ddhruvvv.tech/PrinceNeonArt
#
# Render serves /PrinceNeonArt without a trailing slash, so relative paths
# (css/style.css) would break. This rewrites them to absolute /PrinceNeonArt/... paths.
#
# Usage: bash scripts/build-for-portfolio.sh ../portfolio
set -euo pipefail

PORTFOLIO="${1:?Usage: bash scripts/build-for-portfolio.sh <path-to-portfolio-repo>}"
BASE="/PrinceNeonArt"
SRC="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$PORTFOLIO/PrinceNeonArt"

if [ ! -f "$PORTFOLIO/index.html" ]; then
  echo "Not a portfolio repo (no index.html): $PORTFOLIO" >&2
  exit 1
fi

mkdir -p "$OUT"
cp -R "$SRC/index.html" "$SRC/css" "$SRC/js" "$SRC/images" "$OUT/"
find "$OUT/images" -name .gitkeep -delete

# Asset paths in HTML -> absolute
sed -i.bak \
  -e "s#href=\"css/#href=\"$BASE/css/#g" \
  -e "s#src=\"js/#src=\"$BASE/js/#g" \
  -e "s#src=\"images/#src=\"$BASE/images/#g" \
  -e "s#content=\"images/#content=\"https://ddhruvvv.tech$BASE/images/#g" \
  "$OUT/index.html"

# Photo paths in the gallery list -> absolute
sed -i.bak -e "s#src: \"images/#src: \"$BASE/images/#g" "$OUT/js/gallery.js"

rm -f "$OUT/index.html.bak" "$OUT/js/gallery.js.bak"
echo "Built $OUT"
