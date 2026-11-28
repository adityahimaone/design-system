---
version: alpha
name: "Cairn"
description: "A highland trail and survey-marker archive in deep sea-basalt, quartz ink, and one verdigris beacon."
colors:
  ground: "#0C1718"
  plate: "#152426"
  wash: "#1F3437"
  muted: "#6A8284"
  ink: "#ECF5F5"
  signal: "#42C4C1"
  ochre: "#D49B4B"
  danger: "#E06C65"
  success: "#7EE7D2"
  primary: "#0C1718"
  neutral: "#ECF5F5"
  tertiary: "#42C4C1"
  secondary: "#6A8284"
typography:
  font-display:
    fontFamily: "Cormorant Garamond"
  font-reading:
    fontFamily: "IBM Plex Sans"
  font-mono:
    fontFamily: "IBM Plex Mono"
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "20px"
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

# Cairn

## Overview

A highland trail and survey-marker archive in deep sea-basalt, quartz ink, and one verdigris beacon.

Generated from `src/features/cairn/tokens.json` (or `features/cairn/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **ground (#0C1718):** Deep sea-basalt page ground
- **plate (#152426):** Split slate reading plate
- **wash (#1F3437):** Wet cairn shadow band
- **muted (#6A8284):** Lichen mist secondary caption
- **ink (#ECF5F5):** Quartz chalk primary ink
- **signal (#42C4C1):** Verdigris survey beacon — primary accent
- **ochre (#D49B4B):** Brass survey pin — graphic only
- **danger (#E06C65):** Gale warning status
- **success (#7EE7D2):** Clear ridge pass

## Typography

- **font-display:** Cormorant Garamond
- **font-reading:** IBM Plex Sans
- **font-mono:** IBM Plex Mono

## Honest Contrast Ledger

6 pairs computed from hex (2 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Quartz ink on Basalt ground (`#ECF5F5` on `#0C1718`) | 16.46:1 | PASS | Text at any size |
| Quartz ink on Slate plate (`#ECF5F5` on `#152426`) | 14.44:1 | PASS | Text at any size |
| Verdigris signal on Basalt ground (`#42C4C1` on `#0C1718`) | 8.60:1 | PASS | Text at any size |
| Basalt ground on Verdigris signal (`#0C1718` on `#42C4C1`) | 8.60:1 | PASS | Text at any size |
| Lichen muted on Wet wash (`#6A8284` on `#1F3437`) | 3.20:1 | FAIL | Wash / fill / graphic only — never body type |
| Brass ochre on Quartz ink (`#D49B4B` on `#ECF5F5`) | 2.21:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 4 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.120** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.214 | 0.202 | 0.235 | 0.202 | PASS |
| Accent vs Ground | 0.556 | 0.567 | 0.563 | 0.556 | PASS |
| signal vs danger | 0.120 | 0.142 | 0.254 | 0.120 | PASS |
| danger vs success | 0.201 | 0.228 | 0.303 | 0.201 | PASS |

