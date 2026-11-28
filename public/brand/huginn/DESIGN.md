---
version: alpha
name: "huginn"
description: "huginn design system."
colors:
  field: "#E2281B"
  field-deep: "#C11D12"
  field-lift: "#FF5B4A"
  ink: "#100F0E"
  ink-deep: "#080706"
  ink-raised: "#1B1815"
  bone: "#FFFDF9"
  chalk: "#F4EFE5"
  sheet: "#EBE5D8"
  bone-deep: "#DFD6C3"
  bone-mute: "#C9BFA9"
  cobalt: "#1B2DB0"
  cobalt-lift: "#93A4FF"
  primary: "#080706"
  neutral: "#FFFDF9"
  tertiary: "#E2281B"
  secondary: "#100F0E"
typography:
  display:
    fontFamily: "Bodoni Moda"
  reading:
    fontFamily: "Geist"
  mono:
    fontFamily: "Geist Mono"
---

# huginn

## Overview

huginn design system.

Generated from `src/features/huginn/tokens.json` (or `features/huginn/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **field (#E2281B):** The one loud field per page
- **field-deep (#C11D12):** Pressed field
- **field-lift (#FF5B4A):** Vermilion type on the night surface
- **ink (#100F0E):** Every word, every rule, every cell that stays
- **ink-deep (#080706):** Sunken ground
- **ink-raised (#1B1815):** Raised ground at night
- **bone (#FFFDF9):** The lightest paper; type on the field
- **chalk (#F4EFE5):** The page ground
- **sheet (#EBE5D8):** Inset panels; never a text ground below 13px
- **bone-deep (#DFD6C3):** Sunken ground, hairlines
- **bone-mute (#C9BFA9):** Disabled only (1.59:1 on chalk)
- **cobalt (#1B2DB0):** Focus ring, one link state. The only cold note
- **cobalt-lift (#93A4FF):** Focus at night

## Typography

- **display:** Bodoni Moda
- **reading:** Geist
- **mono:** Geist Mono

## Honest Contrast Ledger

11 pairs computed from hex (2 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Ink on bone (`#100F0E` on `#FFFDF9`) | 18.85:1 | PASS | Text at any size |
| Ink on chalk (`#100F0E` on `#F4EFE5`) | 16.71:1 | PASS | Text at any size |
| Ink on sheet (`#100F0E` on `#EBE5D8`) | 15.26:1 | PASS | Text at any size |
| Bone on the field (`#FFFDF9` on `#E2281B`) | 4.54:1 | PASS | Text at any size |
| Ink on the field (`#100F0E` on `#E2281B`) | 4.15:1 | FAIL | Wash / fill / graphic only — never body type |
| Vermilion as type (`#A31810` on `#F4EFE5`) | 6.80:1 | PASS | Text at any size |
| Cobalt on chalk (`#1B2DB0` on `#F4EFE5`) | 8.94:1 | PASS | Text at any size |
| Muted on chalk (`#5C5449` on `#F4EFE5`) | 6.50:1 | PASS | Text at any size |
| Chalk on ink (`#F4EFE5` on `#100F0E`) | 16.71:1 | PASS | Text at any size |
| Field lift on ink (`#FF5B4A` on `#100F0E`) | 6.24:1 | PASS | Text at any size |
| Bone-mute on chalk (`#C9BFA9` on `#F4EFE5`) | 1.59:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.238** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.589 | 0.588 | 0.574 | 0.574 | PASS |
| Accent vs Ground | 0.286 | 0.298 | 0.238 | 0.238 | PASS |

