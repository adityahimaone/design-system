---
version: alpha
name: "Cove"
description: "Cove is a tidal observatory for the hours after dark: a near-black indigo field, one lumen signal that lights only where a reading is live, and numbers set in mono like an instrument face."
colors:
  abyss: "#060B18"
  deep: "#0B1326"
  raise: "#111D36"
  ink: "#E9F0FF"
  haze: "#8FA3C4"
  lumen: "#3FE3C6"
  lumen-ink: "#04211C"
  ember: "#FF7E9D"
  mist: "#EDF1F7"
  quartz: "#FFFFFF"
  slate: "#0A1224"
  slate-mute: "#4E5D7A"
  tide: "#0A7367"
  ember-day: "#B92F55"
  primary: "#060B18"
  neutral: "#FFFFFF"
  tertiary: "#3FE3C6"
  secondary: "#8FA3C4"
typography:
  font-display:
    fontFamily: "Sora"
  font-reading:
    fontFamily: "Geist"
  font-mono:
    fontFamily: "JetBrains Mono"
  scale-display:
    fontFamily: "clamp(2.9rem"
  scale-h2:
    fontFamily: "clamp(1.75rem"
  scale-h3:
    fontFamily: "1.125rem"
  scale-body:
    fontFamily: "1.0625rem"
  scale-small:
    fontFamily: "0.9375rem"
  scale-caption:
    fontFamily: "0.8125rem"
  scale-label:
    fontFamily: "0.6875rem"
  scale-reading:
    fontFamily: "1.5rem"
  tracking-display:
    fontFamily: "-0.035em"
  tracking-label:
    fontFamily: "0.14em"
  leading-body:
    fontFamily: "1.62"
  leading-heading:
    fontFamily: "1.08"
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  pill: "9999px"
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.5rem"
  6: "2rem"
  7: "3rem"
  8: "4rem"
  9: "6rem"
---

# Cove

## Overview

Cove is a tidal observatory for the hours after dark: a near-black indigo field, one lumen signal that lights only where a reading is live, and numbers set in mono like an instrument face.

Generated from `src/features/cove/tokens.json` (or `features/cove/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **abyss (#060B18):** The night ground. Deep water at 02:00.
- **deep (#0B1326):** Panel fill — one step up from the ground
- **raise (#111D36):** Raised panel for a hovered or selected row
- **ink (#E9F0FF):** Primary text, moon on water
- **haze (#8FA3C4):** Secondary text, axis labels, captions
- **lumen (#3FE3C6):** The signal. Bioluminescence — live data only
- **lumen-ink (#04211C):** Text that sits on the signal
- **ember (#FF7E9D):** Threshold crossed. A state, never decoration
- **mist (#EDF1F7):** Daylight ground
- **quartz (#FFFFFF):** Daylight panel
- **slate (#0A1224):** Daylight text
- **slate-mute (#4E5D7A):** Daylight secondary text
- **tide (#0A7367):** Daylight signal
- **ember-day (#B92F55):** Daylight alarm

## Typography

- **font-display:** Sora
- **font-reading:** Geist
- **font-mono:** JetBrains Mono
- **scale-display:** clamp(2.9rem
- **scale-h2:** clamp(1.75rem
- **scale-h3:** 1.125rem
- **scale-body:** 1.0625rem
- **scale-small:** 0.9375rem
- **scale-caption:** 0.8125rem
- **scale-label:** 0.6875rem
- **scale-reading:** 1.5rem
- **tracking-display:** -0.035em
- **tracking-label:** 0.14em
- **leading-body:** 1.62
- **leading-heading:** 1.08

## Honest Contrast Ledger

12 pairs computed from hex (1 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Ink on abyss (`#E9F0FF` on `#060B18`) | 17.19:1 | PASS | Text at any size |
| Ink on panel (`#E9F0FF` on `#0B1326`) | 16.18:1 | PASS | Text at any size |
| Haze on abyss (`#8FA3C4` on `#060B18`) | 7.68:1 | PASS | Text at any size |
| Lumen on abyss (`#3FE3C6` on `#060B18`) | 12.18:1 | PASS | Text at any size |
| Abyss on lumen (`#060B18` on `#3FE3C6`) | 12.18:1 | PASS | Text at any size |
| Ember on abyss (`#FF7E9D` on `#060B18`) | 8.16:1 | PASS | Text at any size |
| Slate on mist (`#0A1224` on `#EDF1F7`) | 16.47:1 | PASS | Text at any size |
| Slate on quartz (`#0A1224` on `#FFFFFF`) | 18.67:1 | PASS | Text at any size |
| Slate mute on mist (`#4E5D7A` on `#EDF1F7`) | 5.84:1 | PASS | Text at any size |
| Tide on mist (`#0A7367` on `#EDF1F7`) | 5.06:1 | PASS | Text at any size |
| White on tide (`#FFFFFF` on `#0A7367`) | 5.74:1 | PASS | Text at any size |
| Lumen on mist (night signal on daylight — prohibited) (`#3FE3C6` on `#EDF1F7`) | 1.42:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.361** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.428 | 0.449 | 0.459 | 0.428 | PASS |
| Accent vs Ground | 0.382 | 0.361 | 0.416 | 0.361 | PASS |

