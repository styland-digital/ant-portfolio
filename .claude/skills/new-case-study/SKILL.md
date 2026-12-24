---
name: new-case-study
description: Scaffold a new portfolio case study in both locales (FR/EN MDX + media folder) with validated frontmatter. Use when adding a project. Args - slug and discipline, e.g. "/new-case-study maison-kola packaging".
---

1. Validate the slug: kebab-case, unique (check `content/projects/fr/`).
2. Copy `content/projects/_template.fr.mdx` → `content/projects/fr/<slug>.mdx` and `_template.en.mdx` → `content/projects/en/<slug>.mdx`. Create `public/projects/<slug>/.gitkeep`.
3. Ask the user (AskUserQuestion) for what is known: client name or internal project, year, disciplines, services, summary, whether visuals are ready. Unknowns become `[À FOURNIR : …]` / `[TO PROVIDE: …]` with `placeholder: true`.
4. Delegate writing to **case-study-author** (structure) and **i18n-copywriter** (tone, parity).
5. Run `pnpm check:i18n && pnpm verify` and open the page in both locales with `pnpm dev` to confirm it renders.
