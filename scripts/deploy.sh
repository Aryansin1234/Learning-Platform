#!/usr/bin/env bash
# Build locally and publish dist/ to the gh-pages branch (no GitHub Actions needed).
# One-time setup on GitHub: Settings > Pages > Source: "Deploy from a branch", Branch: gh-pages, folder: / (root).
set -euo pipefail

cd "$(dirname "$0")/.."
REMOTE_URL="$(git remote get-url origin)"
BRANCH="gh-pages"
SHA="$(git rev-parse --short HEAD 2>/dev/null || echo local)"
NAME="$(git config user.name || echo deploy)"
EMAIL="$(git config user.email || echo deploy@localhost)"

echo "› Building…"
npm run build --silent

# SPA safety net and skip Jekyll processing on GitHub Pages
cp dist/index.html dist/404.html
touch dist/.nojekyll

echo "› Publishing dist/ to ${BRANCH}…"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -R dist/. "$TMP"/
cd "$TMP"
git init -q -b "$BRANCH"
git config user.name "$NAME"
git config user.email "$EMAIL"
git add -A
git commit -q -m "Deploy ${SHA} ($(date -u +%Y-%m-%dT%H:%M:%SZ))"
git push -q -f "$REMOTE_URL" "$BRANCH"

OWNER_REPO="$(echo "$REMOTE_URL" | sed -E 's#(git@github.com:|https://github.com/)##; s#\.git$##')"
OWNER="${OWNER_REPO%%/*}"
REPO="${OWNER_REPO##*/}"
echo "✓ Pushed. Live in about a minute at: https://$(echo "$OWNER" | tr 'A-Z' 'a-z').github.io/${REPO}/"
