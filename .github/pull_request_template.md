## Summary

<!-- What changes and why. Link the issue / ADR. -->

## Type

- [ ] feat · [ ] fix · [ ] design · [ ] content · [ ] refactor · [ ] perf · [ ] chore/ci/build · [ ] docs

## Screenshots (UI changes — desktop + mobile, FR + EN)

## Test plan

- [ ] `pnpm verify:full` passes locally
- [ ] New logic covered by Vitest / new flows covered by Playwright
- [ ] Checked with keyboard only and with `prefers-reduced-motion: reduce`

## Reviews (`/review`)

- [ ] code-reviewer: APPROVE
- [ ] security-reviewer: SECURE
- [ ] a11y-auditor: PASS (if UI)
- [ ] performance-auditor: WITHIN BUDGET (if deps/media/motion)
- [ ] design-director: compliant with ADRs (if UI)

## Checklist

- [ ] No hard-coded user-facing text (FR/EN dictionaries)
- [ ] No secrets, no personal data (anonymous studio)
- [ ] Design decisions recorded in `docs/design/decisions/`
