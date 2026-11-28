---
version: alpha
name: "Causeway"
description: "A commuter bicycle sold in one carton: kraft ground, galvanised plate, zero radius, and one green sampled off the top tube. The mark is a bar with an arch standing on it — a causeway with a wheel riding it."
colors:
  kraft: "#CFC1A8"
  carton: "#E8E1D3"
  steel: "#C2C7C2"
  graphite: "#444944"
  ink: "#17181A"
  green: "#51D933"
  moss: "#175A0C"
  chalk: "#F5F2E9"
  night: "#141713"
  night-plate: "#1E221D"
  primary: "#141713"
  neutral: "#F5F2E9"
  tertiary: "#175A0C"
  secondary: "#444944"
typography:
  font-display:
    fontFamily: "Archivo"
  font-reading:
    fontFamily: "Archivo"
  font-mono:
    fontFamily: "IBM Plex Mono"
---

# Causeway

## Overview

A commuter bicycle sold in one carton: kraft ground, galvanised plate, zero radius, and one green sampled off the top tube. The mark is a bar with an arch standing on it — a causeway with a wheel riding it.

Generated from `src/features/causeway/tokens.json` (or `features/causeway/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **kraft (#CFC1A8):** Kraft tan — the day ground, the outside of the box
- **carton (#E8E1D3):** Bleached inner face — labels, inset panels
- **steel (#C2C7C2):** Galvanised sheet — the plate, cool against the kraft
- **graphite (#444944):** Secondary text, cold structure
- **ink (#17181A):** Near-black print, tyres, the bar
- **green (#51D933):** The frame — sampled from the top tube
- **moss (#175A0C):** The frame as type — links, signal
- **chalk (#F5F2E9):** Reverse type on ink, waybill white
- **night (#141713):** The depot after dark — night ground
- **night-plate (#1E221D):** A steel sheet against the night ground

## Typography

- **font-display:** Archivo
- **font-reading:** Archivo
- **font-mono:** IBM Plex Mono

## Honest Contrast Ledger

15 pairs computed from hex (4 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| ink on kraft (`#17181A` on `#CFC1A8`) | 10.02:1 | PASS | Text at any size |
| ink on steel (`#17181A` on `#C2C7C2`) | 10.36:1 | PASS | Text at any size |
| ink on carton (`#17181A` on `#E8E1D3`) | 13.66:1 | PASS | Text at any size |
| graphite on kraft (`#444944` on `#CFC1A8`) | 5.19:1 | PASS | Text at any size |
| moss on kraft (`#175A0C` on `#CFC1A8`) | 4.73:1 | PASS | Text at any size |
| moss on carton (`#175A0C` on `#E8E1D3`) | 6.45:1 | PASS | Text at any size |
| chalk on night (`#F5F2E9` on `#141713`) | 16.15:1 | PASS | Text at any size |
| kraft on night (`#CFC1A8` on `#141713`) | 10.20:1 | PASS | Text at any size |
| green on night (`#51D933` on `#141713`) | 9.75:1 | PASS | Text at any size |
| green on ink (`#51D933` on `#17181A`) | 9.58:1 | PASS | Text at any size |
| ink on green (`#17181A` on `#51D933`) | 9.58:1 | PASS | Text at any size |
| green on kraft (`#51D933` on `#CFC1A8`) | 1.05:1 | FAIL | Graphic only — never type |
| chalk on steel (`#F5F2E9` on `#C2C7C2`) | 1.53:1 | FAIL | Graphic only — never type |
| kraft on steel (`#CFC1A8` on `#C2C7C2`) | 1.03:1 | FAIL | Graphic only — never type |
| graphite on ink (`#444944` on `#17181A`) | 1.93:1 | FAIL | Graphic only — never type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.111** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.591 | 0.612 | 0.599 | 0.591 | PASS |
| Accent vs Ground | 0.115 | 0.111 | 0.187 | 0.111 | PASS |

