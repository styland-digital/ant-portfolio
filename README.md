# Styland Portfolio — Styland Digital

Site vitrine de **Styland Digital**, studio de création digitale : branding, packaging et illustration, et applications full stack.
Bilingue FR/EN · Next.js 16 · React 19 · TypeScript strict · Tailwind CSS 4 · MDX · Vercel.

## Démarrer

```bash
corepack enable
pnpm install          # installe aussi les hooks Git (lefthook)
cp .env.example .env.local
pnpm dev              # http://localhost:3000 → redirige vers /fr ou /en
```

## Qualité

| Commande                | Ce qu'elle vérifie                                                                      |
| ----------------------- | --------------------------------------------------------------------------------------- |
| `pnpm verify`           | Prettier, ESLint (typé strict), tsc, taille des fichiers, parité i18n, Vitest, knip     |
| `pnpm verify:full`      | `verify`, puis build, puis Playwright (navigation, contact, axe WCAG 2.2 AA)            |
| `pnpm secrets`          | secretlint                                                                              |
| `pnpm ci:docker:report` | CI complète dans Docker (sur `HEAD`), qui publie le statut `ci/docker` exigé par `main` |
| `pnpm ci:docker:clean`  | Supprime tout ce que la CI Docker garde entre deux runs (image, volumes, instantanés)   |

Les hooks Git bloquent les commits sur `main`, les messages hors Conventional Commits, les secrets et le code non conforme.
La CI tourne **dans Docker en local** (`ci/Dockerfile`, sans crédits GitHub Actions). Elle rejoue tout cela, ajoute TruffleHog, commitlint et les budgets Lighthouse, puis publie le statut `ci/docker` sur le commit. Les workflows `.github/workflows` (avec CodeQL et la revue des dépendances) sont prêts, en déclenchement manuel.

## Contenu

- Textes de l'interface : `src/i18n/dictionaries/{fr,en}.json`
- Études de cas : `content/projects/{fr,en}/<slug>.mdx`, à partir de `content/projects/_template.*.mdx`
- Les projets `placeholder: true` sont visibles en preview, mais masqués en production.

## Variables d'environnement (Vercel)

`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_CAL_LINK` (voir `.env.example`).

`IMAGE_PROTECTION` (facultatif) : protection des visuels des études de cas, **activée par défaut**. Mettre `off` pour la désactiver (dans `.env.local` en local, dans Vercel en production ; prise en compte au build).

## Travailler avec Claude Code

Le harnais (agents, skills, hooks) est décrit dans `CLAUDE.md`. Workflows principaux :
`/design-research`, `/design-decision`, `/new-case-study`, `/review`, `/pre-pr`.
