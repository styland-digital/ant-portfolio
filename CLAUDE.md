# Styland Portfolio — Styland Digital

Site vitrine et outil de prospection de **Styland Digital**, studio de création digitale :
design graphique (branding, packaging, illustration, identité) **et** développement
d'applications complexes full stack. Le studio est **anonyme** : aucun nom de personne,
aucun email personnel dans le code, le contenu ou les métadonnées.

## Stack

- Next.js 16 (App Router, Server Components, Server Actions, `proxy.ts`), React 19, TypeScript strict
- Tailwind CSS 4 (tokens dans `@theme` de `src/app/globals.css`), `motion` + `lenis` pour le mouvement
- MDX pour les études de cas (`content/projects/{fr,en}/*.mdx`), schéma zod
- i18n maison : `/fr` (défaut) et `/en`, dictionnaires `src/i18n/dictionaries/*.json`
- Contact : Server Action + Resend (`RESEND_API_KEY`) et prise de RDV Cal.com (`NEXT_PUBLIC_CAL_LINK`)
- Hébergement Vercel, CI GitHub Actions, pnpm uniquement

**Avant d'écrire du code Next.js, lis la doc versionnée dans `node_modules/next/dist/docs/`.**
Next 16 a changé des API (`params` asynchrones, `proxy.ts` au lieu de `middleware.ts`, plus de `next lint`).

## Commandes

| Commande                | Rôle                                                                                                           |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`              | Serveur de dev                                                                                                 |
| `pnpm verify`           | Format + lint + types + taille des fichiers + parité i18n + tests + knip                                       |
| `pnpm verify:full`      | `verify` + build + e2e Playwright (avant chaque PR)                                                            |
| `pnpm test:e2e`         | Playwright (desktop, mobile, reduced-motion, axe)                                                              |
| `pnpm ci:docker:report` | **CI officielle** : tout le pipeline dans Docker sur `HEAD`, puis publication du statut `ci/docker` sur GitHub |
| `pnpm ci:docker:clean`  | Supprime tout ce que la CI Docker garde entre deux runs (image, volumes pnpm, instantanés)                     |
| `pnpm design:research`  | Captures Playwright des références design (voir plus bas)                                                      |

## Architecture

```
src/app/[lang]/…        routes localisées (layout racine dans [lang])
src/app/actions/        Server Actions (validation zod obligatoire)
src/components/ui/      primitives (Button, Container, …)
src/components/sections/ sections de pages
src/components/case-study/ composants MDX des études de cas
src/i18n/               config des locales, dictionnaires, helpers
src/lib/                logique pure, testée (Vitest colocalisé *.test.ts)
src/proxy.ts            négociation de locale
content/projects/       études de cas MDX FR/EN (paires obligatoires)
docs/design/            recherche (boards), décisions (ADR), design system
e2e/                    tests Playwright
scripts/                outillage (qualité, recherche design)
```

## Qualité : règles non négociables

- TypeScript strict maximal (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`). Interdits : `any`, `!` non-null, `enum`, `as` non justifié.
- **Taille** : fichier ≤ 250 lignes, fonction ≤ 120, complexité ≤ 12, profondeur ≤ 4, paramètres ≤ 4. Au-delà, on découpe.
- Un composant par fichier. Aucun texte visible codé en dur : tout passe par les dictionnaires FR/EN.
- `'use client'` seulement là où il y a de l'interactivité. Les secrets ne sortent jamais du serveur.
- Accessibilité WCAG 2.2 AA, `prefers-reduced-motion` respecté pour **chaque** animation.
- Budgets : Lighthouse Perf ≥ 90, A11y = 100, Best Practices ≥ 95, SEO = 100 (bloquant en CI, preset desktop ; cible mobile vérifiée par `performance-auditor`). LCP < 2,5 s, CLS < 0,1. JS de la home < 170 Ko gzip.
- Toute logique dans `src/lib` a un test. Tout bug corrigé a un test de régression.
- Les hooks (`.claude/hooks`, `lefthook.yml`) formatent, lintent et bloquent les erreurs. **Ne jamais les contourner** (`--no-verify` est bloqué).

## Git & GitHub

- Jamais de commit ni de push sur `main` (bloqué localement et par la protection de branche).
- Branches `<type>/<kebab-name>` : `feat/`, `fix/`, `design/`, `content/`, `chore/`…
- Commits en Conventional Commits (commitlint). PR obligatoire. **Seul l'utilisateur merge.**
- **CI = Docker local** : le compte GitHub n'a pas de crédits Actions. `pnpm ci:docker:report` (image `ci/Dockerfile`) rejoue tout `ci.yml` sur un instantané propre de `HEAD`, avec TruffleHog sur l'historique et commitlint sur la branche, puis publie le statut `ci/docker`. Chaque run, réussi ou non, supprime son instantané et les images CI périmées ; `pnpm ci:docker:clean` libère le reste. La protection de `main` exige ce statut. Les workflows Actions restent en `workflow_dispatch`, prêts à être réactivés.
- Workflow : `/review`, puis `/pre-pr`.

## Design : décisions fondées sur des preuves

- Sources de référence fiables : Awwwards, CSS Design Awards, Dribbble, Godly, SiteInspire (`scripts/design-research/sources.mjs`).
- Pas de Claude in Chrome. La recherche se fait **uniquement** via Playwright (Chromium, ou Edge avec `--browser msedge`).
- Aucune référence de mémoire : chaque référence citée a été capturée (`pnpm design:research capture <url>`).
- Workflow : `/design-research <question>` → board dans `docs/design/research/boards/` → `/design-decision <sujet>` → ADR dans `docs/design/decisions/` → mise à jour des tokens et de `docs/design/system.md`.

## Agents (`.claude/agents/`)

| Agent                 | Quand                                                    |
| --------------------- | -------------------------------------------------------- |
| `design-researcher`   | Avant toute décision design : collecte de références     |
| `design-director`     | Décisions (ADR), tokens, revue de conformité design      |
| `code-reviewer`       | Après chaque changement non trivial, avant chaque PR     |
| `security-reviewer`   | Formulaires, actions, headers, dépendances, workflows CI |
| `a11y-auditor`        | Changements d'UI, de mouvement ou de contenu             |
| `performance-auditor` | Dépendances, médias, animations, nouvelles pages         |
| `i18n-copywriter`     | Tout texte visible FR/EN, SEO                            |
| `case-study-author`   | Ajout ou refonte d'un projet du portfolio                |
| `qa-tester`           | Tests unitaires et e2e, tests de régression              |

## Contenu

- Jamais de client, de chiffre, de récompense ou de témoignage inventé. Ce qui manque s'écrit `[À FOURNIR : …]`, avec `placeholder: true` dans le frontmatter.
- Typographie française correcte (espaces insécables avant `: ; ! ?`, guillemets « », capitales accentuées).
