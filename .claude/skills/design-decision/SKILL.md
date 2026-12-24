---
name: design-decision
description: Record a design decision (ADR) grounded in research boards — art direction, tokens, layout, motion, interaction, content structure. Use when a design direction must be chosen or changed. Args - the decision topic.
---

1. Find relevant boards in `docs/design/research/boards/`. If none covers the topic, run `/design-research` first.
2. Delegate to the **design-director** agent: "Decide <topic>. Cite ≥ 2 references per choice from the boards. Write ADR `docs/design/decisions/NNNN-<slug>.md` from the template, status `proposed`. List the token and component changes required."
3. Present the decision to the user with options considered and trade-offs; ask them to accept (AskUserQuestion) when it changes the brand perception (palette, typography, logo use, tone of motion).
4. On acceptance: set status `accepted`, update `docs/design/system.md` and the `@theme` tokens in `src/app/globals.css`, then implement.
