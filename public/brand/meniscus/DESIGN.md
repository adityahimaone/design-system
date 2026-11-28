---
version: alpha
name: "Meniscus"
description: "The identity of a design-system library: smoked graphite under glass, panes that lift by a 1px specular edge instead of a shadow, one warm caustic where the light exits, and a mark that is the hero band cut into a tile."
colors:
  ground: "#0E1013"
  wash: "#191C21"
  plate: "#101317"
  ink: "#F3F2EF"
  ash: "#8D939C"
  graphite: "#5A6169"
  signal: "#FFA768"
  signal-ink: "#8F4F12"
  paper: "#F4F2EE"
  ink-solid: "#12151A"
  alert: "#F07A6B"
  alert-ink: "#9C352A"
  primary: "#0E1013"
  neutral: "#F4F2EE"
  tertiary: "#FFA768"
  secondary: "#8D939C"
typography:
  font-display:
    fontFamily: "Bricolage Grotesque"
  font-reading:
    fontFamily: "Schibsted Grotesk"
  font-mono:
    fontFamily: "Geist Mono"
rounded:
  xs: "3px"
  sm: "6px"
  md: "10px"
  lg: "16px"
  xl: "24px"
  pill: "999px"
---

# Meniscus

## Overview

The identity of a design-system library: smoked graphite under glass, panes that lift by a 1px specular edge instead of a shadow, one warm caustic where the light exits, and a mark that is the hero band cut into a tile.

Generated from `src/features/meniscus/tokens.json` (or `features/meniscus/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **ground (#0E1013):** Page ground — smoked graphite, never #000
- **wash (#191C21):** Raised pane — one 6% lift over the ground
- **plate (#101317):** Solid reading surface under type
- **ink (#F3F2EF):** Primary ink and the mark body
- **ash (#8D939C):** Secondary text, metadata, labels
- **graphite (#5A6169):** Tertiary — hairlines and graphic weight only
- **signal (#FFA768):** The one caustic — light leaving the glass
- **signal-ink (#8F4F12):** Caustic on board, where amber measures 1.6:1
- **paper (#F4F2EE):** Board scope ground
- **ink-solid (#12151A):** Board scope ink
- **alert (#F07A6B):** Error ink on the ground
- **alert-ink (#9C352A):** Error ink on board

## Typography

- **font-display:** Bricolage Grotesque
- **font-reading:** Schibsted Grotesk
- **font-mono:** Geist Mono

## Honest Contrast Ledger

15 pairs computed from hex (3 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| ink on ground (`#F3F2EF` on `#0E1013`) | 17.02:1 | PASS | Body ink on the smoked ground |
| ink on wash (`#F3F2EF` on `#191C21`) | 15.26:1 | PASS | Body ink on a pane |
| ash on ground (`#8D939C` on `#0E1013`) | 6.16:1 | PASS | Metadata and labels on the ground |
| ash on wash (`#8D939C` on `#191C21`) | 5.52:1 | PASS | Metadata on a pane |
| graphite on ground (`#5A6169` on `#0E1013`) | 3.04:1 | FAIL | 1px hairlines and graphic weight — never type below 24px |
| signal on ground (`#FFA768` on `#0E1013`) | 9.96:1 | PASS | The caustic: links, active tab, small labels |
| signal on wash (`#FFA768` on `#191C21`) | 8.93:1 | PASS | The caustic on a pane |
| ground on signal (`#0E1013` on `#FFA768`) | 9.96:1 | PASS | Button label on caustic — the only ink that works there |
| ink on signal (`#F3F2EF` on `#FFA768`) | 1.71:1 | FAIL | Never: paper ink on caustic |
| ink-solid on paper (`#12151A` on `#F4F2EE`) | 16.36:1 | PASS | Body ink on board |
| graphite on paper (`#5A6169` on `#F4F2EE`) | 5.61:1 | PASS | Board scope metadata |
| ash on paper (`#8D939C` on `#F4F2EE`) | 2.77:1 | FAIL | Never on board — ash measures 2.77:1 there |
| signal-ink on paper (`#8F4F12` on `#F4F2EE`) | 5.70:1 | PASS | Caustic on board |
| alert on ground (`#F07A6B` on `#0E1013`) | 6.99:1 | PASS | Error ink on the ground |
| alert-ink on paper (`#9C352A` on `#F4F2EE`) | 6.35:1 | PASS | Error ink on board |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.175** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.189 | 0.196 | 0.175 | 0.175 | PASS |
| Accent vs Ground | 0.641 | 0.632 | 0.635 | 0.632 | PASS |

