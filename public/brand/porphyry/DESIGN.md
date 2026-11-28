---
version: alpha
name: "Porphyry"
description: "A page composed like a stage: one stone, one light, and a cast that stands in front of the word."
colors:
  stage: "#160A0F"
  stage-plate: "#1F1017"
  stage-sunken: "#0F070A"
  porphyry: "#7A1F3D"
  porphyry-deep: "#4A1226"
  porphyry-ink: "#A6395C"
  gold: "#C9A45C"
  gold-bright: "#E3C98E"
  gold-ink: "#7A561F"
  marble: "#F2EAD9"
  marble-dim: "#B7A99B"
  ink: "#241017"
  vellum: "#F4ECDD"
  vellum-deep: "#E8DDC6"
  vellum-muted: "#6F5F57"
  rule-dark: "#4A3238"
  rule-light: "#CDBDA4"
  ember: "#E08A78"
  primary: "#0F070A"
  neutral: "#F4ECDD"
  tertiary: "#C9A45C"
  secondary: "#B7A99B"
typography:
  display:
    fontFamily: "Cinzel"
  reading:
    fontFamily: "Jost"
  script:
    fontFamily: "Pinyon Script"
  mono:
    fontFamily: "Geist Mono"
rounded:
  sm: "0px"
  md: "0px"
  lg: "0px"
  xl: "0px"
spacing:
  unit: "4px"
---

# Porphyry

## Overview

A page composed like a stage: one stone, one light, and a cast that stands in front of the word.

Generated from `src/features/porphyry/tokens.json` (or `features/porphyry/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **stage (#160A0F):** the dark of the auditorium; the page ground
- **stage-plate (#1F1017):** a raised plate on the stage
- **stage-sunken (#0F070A):** the pit: sunken wells and quiet bands
- **porphyry (#7A1F3D):** the stone field; a surface, never body copy
- **porphyry-deep (#4A1226):** the shadow inside the stone
- **porphyry-ink (#A6395C):** the stone as ornament on the stage (3.10:1, decoration only)
- **gold (#C9A45C):** the signal: one light, gold leaf, focus, the only accent
- **gold-bright (#E3C98E):** the lit edge of the gold
- **gold-ink (#7A561F):** gold as type on vellum (5.63:1)
- **marble (#F2EAD9):** lit marble; reading ink on the stage
- **marble-dim (#B7A99B):** second ink on the stage
- **ink (#241017):** ink on vellum; the reading ink on paper
- **vellum (#F4ECDD):** the light surface; proof plates and fields
- **vellum-deep (#E8DDC6):** the light surface, one shade under
- **vellum-muted (#6F5F57):** second ink on vellum
- **rule-dark (#4A3238):** engraved hairline on the stage
- **rule-light (#CDBDA4):** engraved hairline on vellum
- **ember (#E08A78):** invalid only; never a decorative fill

## Typography

- **display:** Cinzel
- **reading:** Jost
- **script:** Pinyon Script
- **mono:** Geist Mono

## Honest Contrast Ledger

11 pairs computed from hex (2 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Marble on the stage (`#F2EAD9` on `#160A0F`) | 16.18:1 | PASS | Text at any size |
| Gold on the stage (`#C9A45C` on `#160A0F`) | 8.25:1 | PASS | Text at any size |
| Marble-dim on the stage (`#B7A99B` on `#160A0F`) | 8.45:1 | PASS | Text at any size |
| Marble on porphyry (`#F2EAD9` on `#7A1F3D`) | 8.39:1 | PASS | Text at any size |
| Gold on porphyry (`#C9A45C` on `#7A1F3D`) | 4.28:1 | FAIL | Wash / fill / graphic only — never body type |
| Porphyry ink on the stage (`#A6395C` on `#160A0F`) | 3.10:1 | FAIL | Wash / fill / graphic only — never body type |
| Ink on vellum (`#241017` on `#F4ECDD`) | 15.40:1 | PASS | Text at any size |
| Vellum-muted on vellum (`#6F5F57` on `#F4ECDD`) | 5.18:1 | PASS | Text at any size |
| Porphyry on vellum (`#7A1F3D` on `#F4ECDD`) | 8.56:1 | PASS | Text at any size |
| Gold ink on vellum (`#7A561F` on `#F4ECDD`) | 5.63:1 | PASS | Text at any size |
| Ink on gold (`#241017` on `#C9A45C`) | 7.70:1 | PASS | Text at any size |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.215** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.215 | 0.221 | 0.216 | 0.215 | PASS |
| Accent vs Ground | 0.558 | 0.550 | 0.559 | 0.550 | PASS |

