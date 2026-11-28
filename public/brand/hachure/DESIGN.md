---
version: alpha
name: "Hachure"
description: "Relief drawn by density, never by shadow: seven elevation bands on cold survey stock, one chartreuse lichen field, and monospace bearings."
colors:
  stock: "#F2F4EE"
  stock-deep: "#E5E9DF"
  ink: "#16211B"
  pine: "#1E3B2C"
  lichen: "#C9D94E"
  moss: "#4A6B33"
  mist: "#A9BBB0"
  night: "#0A110D"
  alert: "#A82A1C"
  primary: "#0A110D"
  neutral: "#F2F4EE"
  tertiary: "#C9D94E"
  secondary: "#A9BBB0"
typography:
  display:
    fontFamily: "Geist Mono"
    fontWeight: 700
  headline:
    fontFamily: "Geist Mono"
    fontWeight: 700
  subhead:
    fontFamily: "Geist Mono"
    fontSize: "1.0625rem"
    fontWeight: 500
  body:
    fontFamily: "Geist"
    fontSize: "1.0625rem"
    fontWeight: 400
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
  8: "72px"
  9: "104px"
---

# Hachure

## Overview

Relief drawn by density, never by shadow: seven elevation bands on cold survey stock, one chartreuse lichen field, and monospace bearings.

Generated from `src/features/hachure/tokens.json` (or `features/hachure/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **stock (#F2F4EE):** Cold survey paper, faintly green — the only ground
- **stock-deep (#E5E9DF):** The same stock, one band under
- **ink (#16211B):** Pine black, the printed line
- **pine (#1E3B2C):** Deep forest, the far ridge
- **lichen (#C9D94E):** Chartreuse lichen — the one loud field, fills only
- **moss (#4A6B33):** Lichen as type: a darker green that can carry a sentence
- **mist (#A9BBB0):** Valley fog, and the quiet accent under night
- **night (#0A110D):** A range at night, no moon
- **alert (#A82A1C):** Survey red — errors only, never identity

## Typography

- **display:** Geist Mono
- **headline:** Geist Mono
- **subhead:** Geist Mono at 1.0625rem
- **body:** Geist at 1.0625rem

## Honest Contrast Ledger

18 pairs computed from hex (2 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Pine black on stock (`#16211B` on `#F2F4EE`) | 14.95:1 | PASS | Text at any size |
| Bearing on stock (`#586759` on `#F2F4EE`) | 5.42:1 | PASS | Text at any size |
| Ink on the lichen field (`#16211B` on `#C9D94E`) | 10.67:1 | PASS | Text at any size |
| Moss as type (`#4A6B33` on `#F2F4EE`) | 5.51:1 | PASS | Text at any size |
| Lichen as type (`#C9D94E` on `#F2F4EE`) | 1.40:1 | FAIL | Wash / fill / graphic only — never body type |
| Ink on the bench panel (`#16211B` on `#E5E9DF`) | 13.45:1 | PASS | Text at any size |
| Primary button label (`#F2F4EE` on `#16211B`) | 14.95:1 | PASS | Text at any size |
| Text in a field (`#16211B` on `#FBFCF8`) | 16.08:1 | PASS | Text at any size |
| Field perimeter (`#7E8C82` on `#FBFCF8`) | 3.42:1 | FAIL | Wash / fill / graphic only — never body type |
| Survey red on stock (`#A82A1C` on `#F2F4EE`) | 6.29:1 | PASS | Text at any size |
| Stock on night (`#E8EEE7` on `#0A110D`) | 16.21:1 | PASS | Text at any size |
| Bearing on night (`#93A398` on `#0A110D`) | 7.22:1 | PASS | Text at any size |
| Lichen as type, night (`#C9D94E` on `#0A110D`) | 12.30:1 | PASS | Text at any size |
| Mist as secondary type (`#A9BBB0` on `#0A110D`) | 9.48:1 | PASS | Text at any size |
| Ink on the lichen field (`#16211B` on `#C9D94E`) | 10.67:1 | PASS | Text at any size |
| Primary button label (`#0A110D` on `#E8EEE7`) | 16.21:1 | PASS | Text at any size |
| Range accent as type (`#557347` on `#F2F4EE`) | 4.82:1 | PASS | Text at any size |
| Range accent as type, night (`#5A8F67` on `#0A110D`) | 5.06:1 | PASS | Text at any size |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.243** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.261 | 0.243 | 0.297 | 0.243 | PASS |
| Accent vs Ground | 0.486 | 0.503 | 0.501 | 0.486 | PASS |

