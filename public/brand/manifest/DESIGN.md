---
version: alpha
name: "Manifest"
description: "A logistics identity built from corrugated kraft, brick oxide and chambray indigo: a carton whose negative space is the outbound arrow, one waybill ledger, and a contrast table that prints the pairs it fails."
colors:
  stock: "#F4EDE0"
  chalk: "#FCFAF4"
  kraft: "#D8BC93"
  kraft-deep: "#B9905F"
  brick: "#A6382A"
  brick-deep: "#7A271D"
  indigo: "#2F4A6B"
  indigo-deep: "#1B2C42"
  transit: "#3E6B4E"
  ink: "#1A1714"
  primary: "#1A1714"
  neutral: "#FCFAF4"
  tertiary: "#A6382A"
  secondary: "#1B2C42"
typography:
  font-display:
    fontFamily: "Archivo"
  font-reading:
    fontFamily: "Instrument Sans"
  font-mono:
    fontFamily: "DM Mono"
---

# Manifest

## Overview

A logistics identity built from corrugated kraft, brick oxide and chambray indigo: a carton whose negative space is the outbound arrow, one waybill ledger, and a contrast table that prints the pairs it fails.

Generated from `src/features/manifest/tokens.json` (or `features/manifest/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **stock (#F4EDE0):** Waybill paper — the default page ground
- **chalk (#FCFAF4):** Reading plate lifted off the stock
- **kraft (#D8BC93):** Corrugated carton — fields, bands, the mark
- **kraft-deep (#B9905F):** A carton edge in shadow — rules and hatching
- **brick (#A6382A):** Brick oxide — the one warm signal
- **brick-deep (#7A271D):** Pressed brick — fail states and stamps
- **indigo (#2F4A6B):** Workwear chambray — secondary ink
- **indigo-deep (#1B2C42):** Night depot — inverted bands
- **transit (#3E6B4E):** Delivered / cleared status only
- **ink (#1A1714):** Warm lampblack — type, marks, rules

## Typography

- **font-display:** Archivo
- **font-reading:** Instrument Sans
- **font-mono:** DM Mono

## Honest Contrast Ledger

16 pairs computed from hex (4 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| ink on stock (`#1A1714` on `#F4EDE0`) | 15.33:1 | PASS | Text at any size |
| ink on chalk (`#1A1714` on `#FCFAF4`) | 17.10:1 | PASS | Text at any size |
| ink on kraft (`#1A1714` on `#D8BC93`) | 9.80:1 | PASS | Text at any size |
| chalk on brick (`#FCFAF4` on `#A6382A`) | 6.25:1 | PASS | Text at any size |
| stock on ink (`#F4EDE0` on `#1A1714`) | 15.33:1 | PASS | Text at any size |
| chalk on indigo (`#FCFAF4` on `#2F4A6B`) | 8.70:1 | PASS | Text at any size |
| chalk on indigo-deep (`#FCFAF4` on `#1B2C42`) | 13.54:1 | PASS | Text at any size |
| indigo on stock (`#2F4A6B` on `#F4EDE0`) | 7.80:1 | PASS | Text at any size |
| brick on stock (`#A6382A` on `#F4EDE0`) | 5.60:1 | PASS | Text at any size |
| brick-deep on stock (`#7A271D` on `#F4EDE0`) | 8.45:1 | PASS | Text at any size |
| transit on stock (`#3E6B4E` on `#F4EDE0`) | 5.28:1 | PASS | Text at any size |
| ink on kraft-deep (`#1A1714` on `#B9905F`) | 6.13:1 | PASS | Text at any size |
| kraft on chalk (`#D8BC93` on `#FCFAF4`) | 1.74:1 | FAIL | Graphic only — never type |
| brick on ink (`#A6382A` on `#1A1714`) | 2.74:1 | FAIL | Graphic only — never type |
| transit on kraft (`#3E6B4E` on `#D8BC93`) | 3.37:1 | FAIL | Rules, fills, graphic marks |
| stock on kraft (`#F4EDE0` on `#D8BC93`) | 1.56:1 | FAIL | Graphic only — never type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.284** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.298 | 0.284 | 0.316 | 0.284 | PASS |
| Accent vs Ground | 0.454 | 0.469 | 0.467 | 0.454 | PASS |

