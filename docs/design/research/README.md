# Design research

Evidence base for every design decision of Styland Digital.

- `captures/` — raw Playwright captures (screenshots + `facts.json`), **git-ignored**, regenerable with `pnpm design:research`.
- `boards/` — curated, committed research boards. One per question. This is what ADRs cite.

## Tool

```bash
pnpm design:research sources                       # trusted sources
pnpm design:research list awwwards-portfolio       # shortlist entries from a source
pnpm design:research capture <url> <url>           # desktop/mobile screenshots + measured facts
pnpm design:research capture <url> --browser msedge --headed   # fallback if headless is blocked
```

## Board template

```md
# <Question> · YYYY-MM-DD

## Brief

<what we need to decide and for which audience>

## References

| #   | Site | URL | Source | Why it matters | Capture |
| --- | ---- | --- | ------ | -------------- | ------- |

## Patterns (each backed by ≥ 3 references)

1. **<pattern>** — seen in #1, #4, #6. <observation>

## Anti-patterns

- <what hurts a11y / perf / legibility, with reference #>

## Measured facts

<fonts, size ranges, palettes, motion libs frequency, load times — from facts.json>

## Open questions for the design-director

- …
```
