---
version: alpha
name: "Clearing"
description: "A sighting, not a sticker: painted emerald light seen through one pane of glass, a drawn stag on a tapered horizon, and an outlined wordmark."
colors:
  bark: "#0E211C"
  emerald: "#0F4A3C"
  moss: "#2F7A5E"
  glow: "#CBDD82"
  cream: "#F3EDDE"
  hart: "#A9713F"
  primary: "#0E211C"
  neutral: "#F3EDDE"
  tertiary: "#CBDD82"
  secondary: "#0F4A3C"
typography:
  display:
    fontFamily: "Iowan Old Style"
  label:
    fontFamily: "SF Mono"
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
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
  9: "96px"
  10: "128px"
---

# Clearing

## Overview

A sighting, not a sticker: painted emerald light seen through one pane of glass, a drawn stag on a tapered horizon, and an outlined wordmark.

Generated from `src/features/clearing/tokens.json` (or `features/clearing/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **bark (#0E211C):** Brand primitive
- **emerald (#0F4A3C):** Brand primitive
- **moss (#2F7A5E):** Brand primitive
- **glow (#CBDD82):** Brand primitive
- **cream (#F3EDDE):** Brand primitive
- **hart (#A9713F):** Brand primitive

## Typography

- **display:** Iowan Old Style
- **label:** SF Mono

## Honest Contrast Ledger

8 pairs computed from hex (1 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| bark on cream (`#0E211C` on `#F3EDDE`) | 14.35:1 | PASS | Text at any size |
| cream on emerald (`#F3EDDE` on `#0F4A3C`) | 8.71:1 | PASS | Text at any size |
| glow on emerald (`#CBDD82` on `#0F4A3C`) | 6.88:1 | PASS | Text at any size |
| bark on glow (`#0E211C` on `#CBDD82`) | 11.34:1 | PASS | Text at any size |
| secondary on cream (`#4A5A50` on `#F3EDDE`) | 6.27:1 | PASS | Text at any size |
| hart on cream (large / graphic only) (`#A9713F` on `#F3EDDE`) | 3.51:1 | FAIL | Wash / fill / graphic only — never body type |
| cream on dark page (`#F0EAD9` on `#07130F`) | 15.76:1 | PASS | Text at any size |
| glow on dark raised (`#CBDD82` on `#0D201A`) | 11.47:1 | PASS | Text at any size |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.353** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.376 | 0.368 | 0.375 | 0.368 | PASS |
| Accent vs Ground | 0.356 | 0.361 | 0.353 | 0.353 | PASS |

