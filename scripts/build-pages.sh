#!/usr/bin/env bash
# Builds a static copy of the site into ./out-pages, for Cloudflare Pages (site at the domain
# root: PAGES_BASE_PATH="") or GitHub Pages (PAGES_BASE_PATH=/repo-name).
#
#   PAGES_BASE_PATH= SITE_URL=https://werloo.com NEXT_PUBLIC_APP_URL=https://werloo.app \
#     bash scripts/build-pages.sh
#
# GitHub Pages only serves files, so two server-only pieces are set aside during the
# build (and always restored afterwards, even on failure):
#   - src/proxy.ts (locale redirect); a static index.html picks /lv or /en from the
#     browser language instead.
#   - the [...rest] catch-all; GitHub Pages serves 404.html for unknown paths.
# The normal server build is unchanged.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BASE="${PAGES_BASE_PATH?set PAGES_BASE_PATH: empty for a site at the domain root (Cloudflare Pages), or e.g. /werloo-website for GitHub Pages}"
SITE="${SITE_URL:?set SITE_URL, e.g. https://werloo.com or https://werloo.pages.dev}"
OUT="$ROOT/out-pages"
ASIDE="$(mktemp -d)"

# Brand strings come from src/brand.ts (the one place to rename the product).
BRAND_NAME="$(cd "$ROOT" && node --experimental-strip-types --no-warnings -e 'import("./src/brand.ts").then((m) => console.log(m.brand.name))')"
BRAND_SLUG="$(cd "$ROOT" && node --experimental-strip-types --no-warnings -e 'import("./src/brand.ts").then((m) => console.log(m.brand.slug))')"
BRAND_TAGLINE="$(cd "$ROOT" && node --experimental-strip-types --no-warnings -e 'import("./src/brand.ts").then((m) => console.log(m.brand.tagline.en))')"

restore() {
  [ -f "$ASIDE/proxy.ts" ] && mv "$ASIDE/proxy.ts" "$ROOT/src/proxy.ts"
  [ -d "$ASIDE/rest" ] && mv "$ASIDE/rest" "$ROOT/src/app/[lang]/[...rest]"
  [ -d "$ASIDE/reviews" ] && mv "$ASIDE/reviews" "$ROOT/src/app/[lang]/reviews"
  rm -rf "$ASIDE"
}
trap restore EXIT

mv "$ROOT/src/proxy.ts" "$ASIDE/proxy.ts"
mv "$ROOT/src/app/[lang]/[...rest]" "$ASIDE/rest"

# The /reviews page only exists once real reviews are added (static export can't build an empty route).
REVIEW_COUNT="$(cd "$ROOT" && node --experimental-strip-types --no-warnings -e 'import("./src/content/reviews.ts").then((m) => console.log(m.publishableReviews().length))')"
if [ "$REVIEW_COUNT" = "0" ]; then mv "$ROOT/src/app/[lang]/reviews" "$ASIDE/reviews"; fi

(cd "$ROOT" && PAGES_BASE_PATH="$BASE" NEXT_PUBLIC_SITE_URL="$SITE" npx next build)

rm -rf "$OUT"
cp -r "$ROOT/out" "$OUT"
rm -rf "$ROOT/out"

# Root: send visitors to their language, like the server proxy does.
cat > "$OUT/index.html" <<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>$BRAND_NAME — $BRAND_TAGLINE</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="$SITE/en/">
<script>
  (function () {
    var saved = null;
    try { saved = localStorage.getItem("$BRAND_SLUG-locale") || localStorage.getItem("zerrlo-locale") || localStorage.getItem("syllo-locale"); } catch (e) {}
    var langs = navigator.languages || [navigator.language || "en"];
    var pick = saved === "lv" || saved === "en" ? saved :
      (langs.some(function (l) { return /^lv\b/i.test(l); }) ? "lv" : "en");
    location.replace("$BASE/" + pick + "/");
  })();
</script>
<noscript><meta http-equiv="refresh" content="0; url=$BASE/en/"></noscript>
</head>
<body><a href="$BASE/en/">$BRAND_NAME (English)</a> · <a href="$BASE/lv/">$BRAND_NAME (Latviski)</a></body>
</html>
HTML

# Unknown paths: reuse the localized English "not found" page if Next produced one.
if [ ! -f "$OUT/404.html" ]; then
  if [ -f "$OUT/en/404.html" ]; then cp "$OUT/en/404.html" "$OUT/404.html";
  elif [ -f "$OUT/_not-found.html" ]; then cp "$OUT/_not-found.html" "$OUT/404.html";
  else cp "$OUT/index.html" "$OUT/404.html"; fi
fi

touch "$OUT/.nojekyll"
# Cloudflare reads _headers (GitHub Pages ignores it): security headers for every page. A static
# export has inline bootstrap scripts and no per-request nonce, so script-src needs 'unsafe-inline';
# the site has no user input or third-party scripts beyond Cloudflare Web Analytics.
cat > "$OUT/_headers" <<'HDR'
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://cloudflareinsights.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=31536000; includeSubDomains
/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
/brand/*
  Cache-Control: public, max-age=86400
HDR
   # keep the _next/ folder (Jekyll would hide it)
echo "Static site written to $OUT"
