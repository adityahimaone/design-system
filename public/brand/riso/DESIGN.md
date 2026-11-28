---
version: alpha
name: "riso"
description: "riso design system."
colors:
  paper: "#F1EDE4"
  paper-deep: "#E8E1D3"
  paper-light: "#FBF8F0"
  carbon: "#1B1712"
  drum-a: "#F2542D"
  drum-b: "#1D63FF"
  overprint: "#2B192E"
  steel: "#A3A9B2"
  safelight: "#141110"
  primary: "#141110"
  neutral: "#FBF8F0"
  tertiary: "#1D63FF"
  secondary: "#A3A9B2"
typography:
  display:
    fontFamily: "Space Grotesk"
  reading:
    fontFamily: "Geist"
  mono:
    fontFamily: "Geist Mono"
  register:
    fontFamily: "2.2px"
---

# riso

## Overview

riso design system.

Generated from `src/features/riso/tokens.json` (or `features/riso/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **paper (#F1EDE4):** 270gsm unbleached vellum, the only ground
- **paper-deep (#E8E1D3):** The same stock, one shade under
- **paper-light (#FBF8F0):** Input ground, a lighter sheet
- **carbon (#1B1712):** Soy carbon black, the reading ink and the pin
- **drum-a (#F2542D):** Fluorescent orange drum, fill only
- **drum-b (#1D63FF):** Federal blue drum, the second pass
- **overprint (#2B192E):** Where both drums land on the same fibre
- **steel (#A3A9B2):** The pushpin needle, and nothing else
- **safelight (#141110):** Darkroom ground, the second surface

## Typography

- **display:** Space Grotesk
- **reading:** Geist
- **mono:** Geist Mono
- **register:** 2.2px

## Honest Contrast Ledger

13 pairs computed from hex (3 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Carbon on vellum (`#1B1712` on `#F1EDE4`) | 15.26:1 | PASS | Text at any size |
| Carbon on the inset panel (`#1B1712` on `#E8E1D3`) | 13.70:1 | PASS | Text at any size |
| Carbon on drum A (`#1B1712` on `#F2542D`) | 5.16:1 | PASS | Text at any size |
| Carbon on drum B (`#1B1712` on `#1D63FF`) | 3.63:1 | FAIL | Wash / fill / graphic only — never body type |
| Second-impression orange (`#C22E08` on `#F1EDE4`) | 4.87:1 | PASS | Text at any size |
| Federal blue as type (`#0E3F8F` on `#F1EDE4`) | 8.45:1 | PASS | Text at any size |
| Press note on vellum (`#6B6155` on `#F1EDE4`) | 5.19:1 | PASS | Text at any size |
| Fluorescent orange as type (`#F2542D` on `#F1EDE4`) | 2.96:1 | FAIL | Wash / fill / graphic only — never body type |
| Steel on vellum (`#A3A9B2` on `#F1EDE4`) | 2.03:1 | FAIL | Wash / fill / graphic only — never body type |
| Vellum on safelight (`#F1EDE4` on `#141110`) | 16.09:1 | PASS | Text at any size |
| Press note under safelight (`#BEB3A2` on `#141110`) | 9.09:1 | PASS | Text at any size |
| Orange type, dark stock (`#FF7A4D` on `#141110`) | 7.29:1 | PASS | Text at any size |
| Blue type, dark stock (`#6FAEFF` on `#141110`) | 8.21:1 | PASS | Text at any size |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.766** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.766 | 0.766 | 0.766 | 0.766 | PASS |
| Accent vs Ground | 0.766 | 0.766 | 0.766 | 0.766 | PASS |

