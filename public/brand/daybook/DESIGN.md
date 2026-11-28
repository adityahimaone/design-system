---
version: alpha
name: "Daybook"
description: "An office-consultancy identity built from frosted glass over daylight: nine panes on a 64 grid, one slid out of place, real 18px backdrop blur, and a contrast table that prints the pairs it fails."
colors:
  frost: "#E9EEF3"
  haze: "#F7FAFC"
  veil: "#FFFFFF"
  ink: "#131C25"
  slate: "#4C5F72"
  tint: "#2E5C8A"
  sun: "#C0813C"
  glow: "#9FC2DA"
  deep: "#0B1218"
  deep-plate: "#131E28"
  primary: "#0B1218"
  neutral: "#FFFFFF"
  tertiary: "#2E5C8A"
  secondary: "#4C5F72"
typography:
  font-display:
    fontFamily: "IBM Plex Sans"
  font-reading:
    fontFamily: "IBM Plex Sans"
  font-mono:
    fontFamily: "DM Mono"
---

# Daybook

## Overview

An office-consultancy identity built from frosted glass over daylight: nine panes on a 64 grid, one slid out of place, real 18px backdrop blur, and a contrast table that prints the pairs it fails.

Generated from `src/features/daybook/tokens.json` (or `features/daybook/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **frost (#E9EEF3):** Daylight through a window — the day ground
- **haze (#F7FAFC):** Light bloom behind a pane
- **veil (#FFFFFF):** The frosted pane itself — always translucent
- **ink (#131C25):** Type on glass — never pure black
- **slate (#4C5F72):** Captions, secondary text
- **tint (#2E5C8A):** Glass tint — the one signal in day
- **sun (#C0813C):** Daylight in the photograph — accent only
- **glow (#9FC2DA):** Specular edge — the signal at night
- **deep (#0B1218):** The room after dark — night ground
- **deep-plate (#131E28):** A pane against the night ground

## Typography

- **font-display:** IBM Plex Sans
- **font-reading:** IBM Plex Sans
- **font-mono:** DM Mono

## Honest Contrast Ledger

16 pairs computed from hex (4 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| ink on frost (`#131C25` on `#E9EEF3`) | 14.74:1 | PASS | Text at any size |
| ink on haze (`#131C25` on `#F7FAFC`) | 16.42:1 | PASS | Text at any size |
| slate on frost (`#4C5F72` on `#E9EEF3`) | 5.64:1 | PASS | Text at any size |
| tint on frost (`#2E5C8A` on `#E9EEF3`) | 5.97:1 | PASS | Text at any size |
| slate on haze (`#4C5F72` on `#F7FAFC`) | 6.29:1 | PASS | Text at any size |
| tint on haze (`#2E5C8A` on `#F7FAFC`) | 6.65:1 | PASS | Text at any size |
| frost on deep (`#E9EEF3` on `#0B1218`) | 16.15:1 | PASS | Text at any size |
| haze on deep (`#F7FAFC` on `#0B1218`) | 17.99:1 | PASS | Text at any size |
| glow on deep (`#9FC2DA` on `#0B1218`) | 10.06:1 | PASS | Text at any size |
| haze on deep-plate (`#F7FAFC` on `#131E28`) | 16.10:1 | PASS | Text at any size |
| sun on frost (`#C0813C` on `#E9EEF3`) | 2.79:1 | FAIL | Graphic only — never type |
| sun on deep (`#C0813C` on `#0B1218`) | 5.79:1 | PASS | Rules, fills, graphic marks |
| glow on frost (`#9FC2DA` on `#E9EEF3`) | 1.61:1 | FAIL | Graphic only — never type |
| veil on frost (`#FFFFFF` on `#E9EEF3`) | 1.17:1 | FAIL | Graphic only — never type |
| deep-plate on deep (`#131E28` on `#0B1218`) | 1.12:1 | FAIL | Graphic only — never type |
| glow on deep-plate (`#9FC2DA` on `#131E28`) | 9.01:1 | PASS | Rules, fills, graphic marks |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.243** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.251 | 0.254 | 0.243 | 0.243 | PASS |
| Accent vs Ground | 0.488 | 0.485 | 0.483 | 0.483 | PASS |

