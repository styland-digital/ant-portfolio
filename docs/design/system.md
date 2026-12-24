# Design system — Styland Digital

Source of truth for tokens: `src/app/globals.css` (`@theme`). Decisions: `docs/design/decisions/`.

## Colour

| Token         | Hex       | Pair                     | Ratio |
| ------------- | --------- | ------------------------ | ----- |
| `ink`         | `#141413` | on `paper` / bg          | 15.32 |
| `paper`       | `#ECEAE4` | on `ink`                 | 15.32 |
| `muted`       | `#9A968D` | on `ink`                 | 6.25  |
| `muted-paper` | `#5C5A54` | on `paper`               | 5.73  |
| `line`        | `#2A2926` | decorative rules on ink  | —     |
| `accent`      | `#FF3D7F` | on `ink` only; ink on it | 5.47  |

## Type

| Role    | Family              | Size                                      | Leading | Tracking |
| ------- | ------------------- | ----------------------------------------- | ------- | -------- |
| display | Bricolage Grotesque | `clamp(3.25rem, min(11vw, 14svh), 12rem)` | 0.9     | −0.045em |
| h2      | Bricolage Grotesque | `clamp(2rem, 5vw, 4.5rem)`                | 1       | −0.03em  |
| h3      | Bricolage Grotesque | `clamp(1.5rem, 2.5vw, 2.25rem)`           | 1.1     | −0.02em  |
| body    | Bricolage Grotesque | 1.0625rem                                 | 1.55    | 0        |
| label   | Geist Mono          | 0.75rem, uppercase                        | 1.4     | +0.04em  |

## Space & grid

12 columns, 24px gutter/margin (16px < 640px). Section rhythm: `py-28` desktop, `py-20` mobile.

## Motion

| Token           | Value                            |
| --------------- | -------------------------------- |
| `ease-out-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| reveal          | 0.9s, y 24px → 0, stagger 0.08s  |
| hover           | 0.3s                             |

Reduced motion: no smooth scroll, no positional transitions, content visible immediately.
