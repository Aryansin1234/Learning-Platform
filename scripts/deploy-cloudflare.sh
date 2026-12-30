#!/usr/bin/env bash
# Build locally and publish dist/ to Cloudflare Pages (no GitHub needed).
# One-time: npx wrangler login
set -euo pipefail
cd "$(dirname "$0")/.."
PROJECT="${CF_PAGES_PROJECT:-learning-platform}"

echo "› Building…"
npm run build --silent

# Create the project the first time (ignored if it already exists)
npx --yes wrangler@latest pages project create "$PROJECT" --production-branch main >/dev/null 2>&1 || true

echo "› Uploading to Cloudflare Pages project: $PROJECT"
npx --yes wrangler@latest pages deploy dist --project-name "$PROJECT" --branch main --commit-dirty=true
