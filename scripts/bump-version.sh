#!/bin/sh
# Bump the cache-busting version in index.html (?v=...) and sw.js (VERSION).
# Usage: scripts/bump-version.sh [version]   (default: today's date + short git hash)
set -eu
cd "$(dirname "$0")/.."
NEW="${1:-$(date +%Y-%m-%d).$(git rev-parse --short HEAD 2>/dev/null || date +%H%M%S)}"
perl -pi -e "s/\?v=[A-Za-z0-9._-]+/?v=$NEW/g" index.html
perl -pi -e "s/^const VERSION = \"[^\"]*\";/const VERSION = \"$NEW\";/" sw.js
echo "Cache version set to $NEW"
grep -n "?v=" index.html | sed 's/^/  index.html:/'
grep -n "^const VERSION" sw.js | sed 's/^/  sw.js:/'
