---
name: review
description: Full multi-angle review of the current branch — code, security, accessibility, performance, design compliance — run in parallel by the specialist agents, merged into one verdict. Use before opening a PR or when the user asks for a review.
---

1. `git diff --stat main...HEAD` and `git status` to scope the change. If the diff is empty, say so and stop.
2. Launch **in parallel** (single message, multiple Agent calls):
   - `code-reviewer` — always
   - `security-reviewer` — always
   - `a11y-auditor` — if `src/components`, `src/app`, CSS or content changed
   - `performance-auditor` — if dependencies, media, motion or pages changed
   - `design-director` (design review mode) — if UI changed
3. Merge results into one table sorted by severity; de-duplicate overlapping findings.
4. Fix every blocker/critical/high/major finding (or explain why it is a false positive), re-run `pnpm verify`, and re-run only the reviewers that reported blockers.
5. Final line: **READY FOR PR** or **NOT READY** with the remaining items.
