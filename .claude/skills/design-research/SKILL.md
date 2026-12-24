---
name: design-research
description: Run a grounded design research pass (Awwwards, CSS Design Awards, Dribbble, Godly, SiteInspire) with headless Playwright and produce a research board. Use before any design decision, redesign or new UI pattern. Args - the question/brief, e.g. "/design-research case study page layout for packaging projects".
---

1. Restate the brief as one question (e.g. "How do top studio portfolios present a mixed design + dev project index?").
2. Delegate to the **design-researcher** agent with that question. Ask it for 6–10 captured references across ≥ 2 sources, and a board in `docs/design/research/boards/`.
3. When the board is written, read it and check: every reference has a real URL + capture path; patterns are backed by ≥ 3 references; facts and opinions are separated. Send it back if not.
4. Summarise to the user in ≤ 10 lines: the 3–5 strongest patterns, the board path, and open questions. Suggest `/design-decision` as the next step.
