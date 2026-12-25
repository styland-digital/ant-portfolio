#!/usr/bin/env bash
# Runs inside the CI container. The clean snapshot of HEAD is mounted at /src and copied to
# /work, on the container filesystem: a Windows bind mount is ~10× slower for node_modules.
# Same gates, same order as .github/workflows/ci.yml. Fails fast.
set -euo pipefail

step() {
  local name="$1"; shift
  local start=$SECONDS
  echo "::group::${name}"
  if "$@"; then
    echo "::endgroup::"
    printf '✔ %-28s %4ss\n' "$name" "$((SECONDS - start))" | tee -a /src/.ci-summary
  else
    echo "::endgroup::"
    printf '✖ %-28s %4ss\n' "$name" "$((SECONDS - start))" | tee -a /src/.ci-summary
    exit 1
  fi
}

: > /src/.ci-summary
cp -a /src/. /work && rm -f /work/.ci-summary
cd /work
# The snapshot has no .git: some checks rely on `git ls-files`.
git init -q && git add -A >/dev/null

step "install"          pnpm install --frozen-lockfile --prefer-offline --store-dir /pnpm-store \
                          --fetch-timeout 600000 --fetch-retries 5 --network-concurrency 8
step "format"           pnpm format:check
step "lint"             pnpm lint
step "typecheck"        pnpm typecheck
step "file size"        pnpm check:file-size
step "i18n parity"      pnpm check:i18n
step "unit tests"       pnpm test
step "dead code (knip)" pnpm knip
step "secrets"          pnpm secrets
step "audit (prod)"     pnpm audit --prod --audit-level=high
step "build"            pnpm build
step "e2e + axe"        pnpm test:e2e
CHROME_PATH="$(ls -d /ms-playwright/chromium-*/chrome-linux*/chrome | head -1)"
export CHROME_PATH
# Budgets are measured on what visitors get: a production build (indexable, no placeholders).
lighthouse() {
  VERCEL_ENV=production pnpm build >/dev/null && pnpm exec lhci autorun
  local rc=$?
  cp -r .lighthouseci /src/ 2>/dev/null || true # reports kept for diagnosis
  return $rc
}
step "lighthouse (prod)" lighthouse

# Not a gate: drop packages no longer in the lockfile, so the store volume does not grow forever.
pnpm store prune --store-dir /pnpm-store >/dev/null 2>&1 || true

echo
echo "All gates passed."
