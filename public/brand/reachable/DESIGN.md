---
version: alpha
name: "Reachable"
description: "A signal-led outbound workspace in warm botanical sage, frosted optical controls, Source Serif 4 display, and one forest-emerald route arc."
colors:
  ground: "#F5F9F4"
  plate: "#FFFFFF"
  wash: "#E6F1EB"
  rline: "#CFE4D8"
  moss: "#B5D98C"
  ink: "#2B2E28"
  muted: "#5C6158"
  signal: "#2E7D5B"
  forest: "#216145"
  caution: "#C48B1A"
  danger: "#B83227"
  night: "#0E1612"
  primary: "#0E1612"
  neutral: "#FFFFFF"
  tertiary: "#FFFFFF"
  secondary: "#5C6158"
typography:
  font-display:
    fontFamily: "Source Serif 4"
  font-reading:
    fontFamily: "DM Sans"
  font-mono:
    fontFamily: "JetBrains Mono"
rounded:
  xs: "6px"
  sm: "10px"
  md: "12px"
  lg: "18px"
  pill: "999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
  8: "64px"
---

# Reachable

## Overview

A signal-led outbound workspace in warm botanical sage, frosted optical controls, Source Serif 4 display, and one forest-emerald route arc.

Generated from `src/features/reachable/tokens.json` (or `features/reachable/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **ground (#F5F9F4):** Botanical sage uncoated paper ground (Day)
- **plate (#FFFFFF):** Solid reading plate & floating signal tooltip surface
- **wash (#E6F1EB):** Emerald tint wash for compose badges and inset bands
- **rline (#CFE4D8):** Headline underline highlight & botanical hairline rule
- **moss (#B5D98C):** Atmospheric field wash — ambient graphic only
- **ink (#2B2E28):** Warm pine-charcoal primary ink
- **muted (#5C6158):** Secondary editorial & caption ink
- **signal (#2E7D5B):** Forest-emerald signal accent — primary action, beacon, canvas arcs
- **forest (#216145):** Pressed primary action & high-contrast emerald ink on tint
- **caution (#C48B1A):** Buying-signal amber — badge dot & graphic accent only
- **danger (#B83227):** Bounce & deliverability alert
- **night (#0E1612):** Deep pine-slate page ground (Night scope)

## Typography

- **font-display:** Source Serif 4
- **font-reading:** DM Sans
- **font-mono:** JetBrains Mono

## Honest Contrast Ledger

9 pairs computed from hex (3 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Pine ink on Botanical ground (`#2B2E28` on `#F5F9F4`) | 12.95:1 | PASS | Text at any size |
| Pine ink on White plate (`#2B2E28` on `#FFFFFF`) | 13.78:1 | PASS | Text at any size |
| Muted ink on Botanical ground (`#5C6158` on `#F5F9F4`) | 5.97:1 | PASS | Text at any size |
| White plate on Forest route (`#FFFFFF` on `#2E7D5B`) | 5.00:1 | PASS | Text at any size |
| Deep route on Tint wash (`#216145` on `#E6F1EB`) | 6.34:1 | PASS | Text at any size |
| Botanical ground on Night canvas (`#F5F9F4` on `#0E1612`) | 17.28:1 | PASS | Text at any size |
| Caution amber on White plate (`#C48B1A` on `#FFFFFF`) | 2.98:1 | FAIL | Wash / fill / graphic only — never body type |
| Moss wash on Botanical ground (`#B5D98C` on `#F5F9F4`) | 1.49:1 | FAIL | Wash / fill / graphic only — never body type |
| Rule line on Botanical ground (`#CFE4D8` on `#F5F9F4`) | 1.25:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 3 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.055** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.236 | 0.246 | 0.249 | 0.236 | PASS |
| Accent vs Ground | 0.447 | 0.437 | 0.454 | 0.437 | PASS |
| signal vs danger | 0.055 | 0.067 | 0.241 | 0.055 | PASS |

