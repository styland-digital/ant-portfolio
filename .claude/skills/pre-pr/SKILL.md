---
name: pre-pr
description: Gate and open a pull request — runs the full local verification, the multi-agent review, then pushes the feature branch and opens a PR with the template. Use when work on a branch is complete.
---

1. Refuse if on `main` (create a branch `<type>/<kebab-name>` first).
2. `pnpm verify:full` (format, lint, types, file size, i18n, unit, knip, build, e2e). Any failure → fix and rerun. Never `--no-verify`.
3. Run `/review`. Proceed only on **READY FOR PR**.
4. Ensure commits follow Conventional Commits (`git log main..HEAD --oneline`).
5. Ask the user before pushing. Then `git push -u origin <branch>` and `gh pr create` filling `.github/pull_request_template.md` (summary, screenshots for UI, test plan, review verdicts).
6. Run `pnpm ci:docker:report` on the pushed HEAD (GitHub Actions has no credits). It runs every CI gate in Docker and publishes the `ci/docker` status required by `main`. If it fails: fix, commit, push, rerun. Never merge yourself: the user merges.
