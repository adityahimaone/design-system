---
version: alpha
name: "Bluewater Freight"
description: "Bluewater Freight is a passage system for maritime operators: a near-black sea, one silver wake that marks only what is actually moving, and 1px chart rules that carry every number in mono."
colors:
  abyss: "#040B14"
  deep: "#08141F"
  raise: "#0D1D2C"
  ink: "#E9F1F8"
  haze: "#7C93A7"
  wake: "#8FB6D6"
  wake-ink: "#04121B"
  foam: "#F4F9FD"
  mist: "#EDF3F8"
  quartz: "#FFFFFF"
  slate: "#07131F"
  slate-mute: "#46586A"
  wake-deep: "#17608C"
  primary: "#040B14"
  neutral: "#FFFFFF"
  tertiary: "#8FB6D6"
  secondary: "#7C93A7"
typography:
  font-display:
    fontFamily: "Archivo"
  font-reading:
    fontFamily: "Inter"
  font-mono:
    fontFamily: "Geist Mono"
  scale-display:
    fontFamily: "clamp(2.8rem"
  scale-h2:
    fontFamily: "clamp(1.7rem"
  scale-h3:
    fontFamily: "1.0625rem"
  scale-body:
    fontFamily: "1.0625rem"
  scale-small:
    fontFamily: "0.9375rem"
  scale-caption:
    fontFamily: "0.8125rem"
  scale-label:
    fontFamily: "0.6875rem"
  scale-reading:
    fontFamily: "1.375rem"
  tracking-display:
    fontFamily: "-0.03em"
  tracking-label:
    fontFamily: "0.16em"
  leading-body:
    fontFamily: "1.6"
  leading-heading:
    fontFamily: "1.06"
rounded:
  none: "0px"
  sm: "2px"
  line: "1px"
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

# Bluewater Freight

## Overview

Bluewater Freight is a passage system for maritime operators: a near-black sea, one silver wake that marks only what is actually moving, and 1px chart rules that carry every number in mono.

Generated from `src/features/bluewater/tokens.json` (or `features/bluewater/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **abyss (#040B14):** The night ground. Open water with no light on it.
- **deep (#08141F):** Panel fill — one fathom up from the ground
- **raise (#0D1D2C):** Raised panel: hovered row, open disclosure
- **ink (#E9F1F8):** Primary text — cold daylight on steel
- **haze (#7C93A7):** Secondary text, legend, axis labels
- **wake (#8FB6D6):** The signal. Churned water — it marks movement, never decoration
- **wake-ink (#04121B):** Text that sits on the signal
- **foam (#F4F9FD):** The brightest value allowed; used once per screen at most
- **mist (#EDF3F8):** Daylight ground — fog offshore
- **quartz (#FFFFFF):** Daylight panel
- **slate (#07131F):** Daylight text
- **slate-mute (#46586A):** Daylight secondary text
- **wake-deep (#17608C):** Daylight signal — the wake has to darken to stay readable on fog

## Typography

- **font-display:** Archivo
- **font-reading:** Inter
- **font-mono:** Geist Mono
- **scale-display:** clamp(2.8rem
- **scale-h2:** clamp(1.7rem
- **scale-h3:** 1.0625rem
- **scale-body:** 1.0625rem
- **scale-small:** 0.9375rem
- **scale-caption:** 0.8125rem
- **scale-label:** 0.6875rem
- **scale-reading:** 1.375rem
- **tracking-display:** -0.03em
- **tracking-label:** 0.16em
- **leading-body:** 1.6
- **leading-heading:** 1.06

## Honest Contrast Ledger

15 pairs computed from hex (1 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Ink on abyss (`#E9F1F8` on `#040B14`) | 17.31:1 | PASS | Text at any size |
| Ink on deep (`#E9F1F8` on `#08141F`) | 16.28:1 | PASS | Text at any size |
| Ink on raise (`#E9F1F8` on `#0D1D2C`) | 14.97:1 | PASS | Text at any size |
| Haze on abyss (`#7C93A7` on `#040B14`) | 6.20:1 | PASS | Text at any size |
| Haze on deep (`#7C93A7` on `#08141F`) | 5.83:1 | PASS | Text at any size |
| Wake on abyss (`#8FB6D6` on `#040B14`) | 9.25:1 | PASS | Text at any size |
| Wake ink on wake (`#04121B` on `#8FB6D6`) | 8.88:1 | PASS | Text at any size |
| Foam on abyss (`#F4F9FD` on `#040B14`) | 18.64:1 | PASS | Text at any size |
| Slate on mist (`#07131F` on `#EDF3F8`) | 16.74:1 | PASS | Text at any size |
| Slate on quartz (`#07131F` on `#FFFFFF`) | 18.72:1 | PASS | Text at any size |
| Slate mute on mist (`#46586A` on `#EDF3F8`) | 6.56:1 | PASS | Text at any size |
| Wake deep on mist (`#17608C` on `#EDF3F8`) | 6.08:1 | PASS | Text at any size |
| Wake deep on quartz (`#17608C` on `#FFFFFF`) | 6.80:1 | PASS | Text at any size |
| Muted on the footer plate (`#A9BECD` on `#040B14`) | 10.28:1 | PASS | Text at any size |
| Wake on mist (night signal on daylight — prohibited) (`#8FB6D6` on `#EDF3F8`) | 1.91:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.324** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.492 | 0.487 | 0.488 | 0.487 | PASS |
| Accent vs Ground | 0.328 | 0.333 | 0.324 | 0.324 | PASS |

