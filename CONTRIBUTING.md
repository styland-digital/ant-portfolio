# Contributing

1. `corepack enable && pnpm install` (installs git hooks through lefthook).
2. `git switch -c <type>/<kebab-name>`; direct commits to `main` are refused.
3. Read `CLAUDE.md`: architecture, quality rules and design workflow.
4. Commit with Conventional Commits (`feat: …`, `fix: …`, `design: …`, `content: …`).
5. Before the PR: `pnpm verify:full`, then push and run `pnpm ci:docker:report` (Docker CI on HEAD; publishes the required `ci/docker` status). Open the PR with the template; the owner merges.

Adding a project: see `.claude/skills/new-case-study/SKILL.md` or copy `content/projects/_template.*.mdx`.
