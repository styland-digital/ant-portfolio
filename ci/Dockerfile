# Local CI image — mirrors .github/workflows/ci.yml (GitHub Actions has no credits).
# Playwright's official image ships Chromium + every system dependency it needs.
FROM mcr.microsoft.com/playwright:v1.66.1-noble

ENV CI=1 \
    NEXT_TELEMETRY_DISABLED=1 \
    NEXT_PUBLIC_SITE_URL=https://example.com \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0 \
    PNPM_HOME=/pnpm \
    PATH=/pnpm:$PATH

# Exact pnpm version from package.json#packageManager, baked into the image.
RUN corepack enable && corepack prepare pnpm@11.15.1 --activate && pnpm --version

WORKDIR /work
COPY run-ci.sh /usr/local/bin/run-ci
RUN chmod +x /usr/local/bin/run-ci

ENTRYPOINT ["run-ci"]
