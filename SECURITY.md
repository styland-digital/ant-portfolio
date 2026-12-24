# Security policy

Report vulnerabilities privately through GitHub: **Security → Report a vulnerability** on this repository.
Do not open public issues for security problems. We aim to acknowledge within 72 hours.

## Measures in place

- Secrets only in Vercel environment variables; secret scanning locally (secretlint, pre-commit) and in CI (TruffleHog), plus GitHub push protection.
- Strict security headers and Content-Security-Policy (`next.config.ts`).
- Server Actions validate every input with zod; the contact form has honeypot and timing checks plus rate limiting.
- Dependencies: Dependabot, `pnpm audit` and dependency review on every PR; CodeQL static analysis.
- GitHub Actions pinned to commit SHAs with least-privilege permissions.
