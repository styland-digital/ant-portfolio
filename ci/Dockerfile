# Local CI image — mirrors .github/workflows/ci.yml (GitHub Actions has no credits).
# Playwright's official image ships Chromium + every system dependency it needs.
FROM mcr.microsoft.com/playwright:v1.66.1-noble

ENV CI=1 \
    NEXT_TELEMETRY_DISABLED=1 \
    NEXT_PUBLIC_SITE_URL=https://example.com

# Exact pnpm version from package.json#packageManager (recent Node images ship no corepack).
RUN npm install -g pnpm@11.15.1 && pnpm --version

WORKDIR /work
COPY run-ci.sh /usr/local/bin/run-ci
RUN chmod +x /usr/local/bin/run-ci

ENTRYPOINT ["run-ci"]
