---
version: alpha
name: "Strand"
description: "Strand is a coastal interface system for reading in daylight: every surface is a pane of sea-glass over dune light, the ink is the colour of deep water, and one sun-warm signal marks the place where something happens."
colors:
  dune: "#F3F0E8"
  quartz: "#FFFFFF"
  marine: "#13232A"
  haze: "#57696E"
  sun: "#A85A22"
  sun-ink: "#8A4A1C"
  sun-wash: "#F6E6D8"
  depth: "#2F5F6B"
  night-ground: "#0A1114"
  night-plate: "#162023"
  night-ink: "#EFEDE6"
  night-haze: "#9AA8AB"
  night-sun: "#E9A469"
  primary: "#0A1114"
  neutral: "#FFFFFF"
  tertiary: "#A85A22"
  secondary: "#57696E"
typography:
  font-display:
    fontFamily: "Instrument Sans"
  font-reading:
    fontFamily: "Geist"
  font-mono:
    fontFamily: "Geist Mono"
  scale-display:
    fontFamily: "clamp(2.5rem"
  scale-h1:
    fontFamily: "clamp(2rem"
  scale-h2:
    fontFamily: "clamp(1.55rem"
  scale-h3:
    fontFamily: "clamp(1.15rem"
  scale-body:
    fontFamily: "1.0625rem"
  scale-caption:
    fontFamily: "0.875rem"
  scale-label:
    fontFamily: "0.6875rem"
  leading-display:
    fontFamily: "0.98"
  leading-heading:
    fontFamily: "1.12"
  leading-body:
    fontFamily: "1.62"
  tracking-display:
    fontFamily: "-0.035em"
  tracking-label:
    fontFamily: "0.14em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "14px"
  lg: "22px"
  pill: "9999px"
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  6: "1.5rem"
  8: "2rem"
  12: "3rem"
  16: "4rem"
  24: "6rem"
  32: "8rem"
---

# Strand

## Overview

Strand is a coastal interface system for reading in daylight: every surface is a pane of sea-glass over dune light, the ink is the colour of deep water, and one sun-warm signal marks the place where something happens.

Generated from `src/features/strand/tokens.json` (or `features/strand/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **dune (#F3F0E8):** Dune-light ground, sampled from the dry sand
- **quartz (#FFFFFF):** Glass fill — the pane is always this white
- **marine (#13232A):** Marine ink: deep water at the horizon
- **haze (#57696E):** Haze — secondary text and labels
- **sun (#A85A22):** Sun — the one signal, low light on sand
- **sun-ink (#8A4A1C):** Sun ink for text, where the fill is too light
- **sun-wash (#F6E6D8):** Sun wash — tags and quiet emphasis
- **depth (#2F5F6B):** Depth — the rare cool ink
- **night-ground (#0A1114):** Night ground, after the light goes
- **night-plate (#162023):** Night pane over the ground
- **night-ink (#EFEDE6):** Night ink, foam on dark water
- **night-haze (#9AA8AB):** Night haze — secondary text
- **night-sun (#E9A469):** Night sun — the signal after dusk

## Typography

- **font-display:** Instrument Sans
- **font-reading:** Geist
- **font-mono:** Geist Mono
- **scale-display:** clamp(2.5rem
- **scale-h1:** clamp(2rem
- **scale-h2:** clamp(1.55rem
- **scale-h3:** clamp(1.15rem
- **scale-body:** 1.0625rem
- **scale-caption:** 0.875rem
- **scale-label:** 0.6875rem
- **leading-display:** 0.98
- **leading-heading:** 1.12
- **leading-body:** 1.62
- **tracking-display:** -0.035em
- **tracking-label:** 0.14em

## Honest Contrast Ledger

12 pairs computed from hex (1 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Marine on quartz (`#13232A` on `#FFFFFF`) | 16.13:1 | PASS | Text at any size |
| Marine on dune (`#13232A` on `#F3F0E8`) | 14.17:1 | PASS | Text at any size |
| Marine on glass (`#13232A` on `#FCFCFA`) | 15.71:1 | PASS | Text at any size |
| Haze on quartz (`#57696E` on `#FFFFFF`) | 5.75:1 | PASS | Text at any size |
| White on sun (`#FFFFFF` on `#A85A22`) | 5.06:1 | PASS | Text at any size |
| Sun ink on quartz (`#8A4A1C` on `#FFFFFF`) | 6.82:1 | PASS | Text at any size |
| Depth on quartz (`#2F5F6B` on `#FFFFFF`) | 7.07:1 | PASS | Text at any size |
| Night ink on night ground (`#EFEDE6` on `#0A1114`) | 16.25:1 | PASS | Text at any size |
| Night ink on night glass (`#EFEDE6` on `#22292C`) | 12.61:1 | PASS | Text at any size |
| Night haze on night ground (`#9AA8AB` on `#0A1114`) | 7.76:1 | PASS | Text at any size |
| Night ground on night sun (`#0A1114` on `#E9A469`) | 9.05:1 | PASS | Text at any size |
| Sun on dune (signal fill on sand — large / mark only) (`#A85A22` on `#F3F0E8`) | 4.44:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.294** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.294 | 0.295 | 0.294 | 0.294 | PASS |
| Accent vs Ground | 0.610 | 0.603 | 0.604 | 0.603 | PASS |

