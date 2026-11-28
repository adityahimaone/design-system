---
version: alpha
name: "Vitrine"
description: "Vitrine is a design system for design engineers building translucent product interfaces that keeps depth readable, made of one half-light V mark, one glass container, one halftone light and native fields."
colors:
  case: "#0B0D10"
  case-raised: "#12171B"
  case-line: "#202A30"
  frost: "#F2F6F8"
  frost-hi: "#FFFFFF"
  vellum: "#DCE4E9"
  graphite: "#45525B"
  subtle: "#5E6D76"
  signal: "#D9FF43"
  signal-ink: "#38420F"
  iris: "#5B4BE8"
  iris-light: "#9A8CFF"
  clay: "#B23A1D"
  clay-light: "#FF8A6E"
  mint: "#7CF0C4"
  mint-dark: "#176B4D"
  primary: "#0B0D10"
  neutral: "#FFFFFF"
  tertiary: "#D9FF43"
  secondary: "#45525B"
typography:
  font-display:
    fontFamily: "Space Grotesk"
  font-reading:
    fontFamily: "Geist"
  font-mono:
    fontFamily: "Geist Mono"
  size-label:
    fontFamily: "0.6875rem"
  size-sm:
    fontFamily: "0.875rem"
  size-base:
    fontFamily: "1rem"
  size-lg:
    fontFamily: "1.125rem"
  size-xl:
    fontFamily: "1.5rem"
  size-2xl:
    fontFamily: "2rem"
  size-3xl:
    fontFamily: "2.75rem"
  size-4xl:
    fontFamily: "4rem"
  tracking-display:
    fontFamily: "-0.055em"
  tracking-label:
    fontFamily: "0.14em"
  leading-tight:
    fontFamily: "0.96"
  leading-body:
    fontFamily: "1.6"
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  pill: "999px"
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

# Vitrine

## Overview

Vitrine is a design system for design engineers building translucent product interfaces that keeps depth readable, made of one half-light V mark, one glass container, one halftone light and native fields.

Generated from `src/features/vitrine/tokens.json` (or `features/vitrine/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **case (#0B0D10):** Ground, ink, the case itself
- **case-raised (#12171B):** Raised dark surface
- **case-line (#202A30):** Hairline on case
- **frost (#F2F6F8):** Light ground, glass white
- **frost-hi (#FFFFFF):** Specular white
- **vellum (#DCE4E9):** Quiet light underlay
- **graphite (#45525B):** Secondary text on light
- **subtle (#5E6D76):** Hints, placeholders on light
- **signal (#D9FF43):** The one loud field
- **signal-ink (#38420F):** Text on signal
- **iris (#5B4BE8):** Focus, links, cool accent
- **iris-light (#9A8CFF):** Iris on dark
- **clay (#B23A1D):** Errors on light
- **clay-light (#FF8A6E):** Errors on dark
- **mint (#7CF0C4):** Success on dark
- **mint-dark (#176B4D):** Success on light

## Typography

- **font-display:** Space Grotesk
- **font-reading:** Geist
- **font-mono:** Geist Mono
- **size-label:** 0.6875rem
- **size-sm:** 0.875rem
- **size-base:** 1rem
- **size-lg:** 1.125rem
- **size-xl:** 1.5rem
- **size-2xl:** 2rem
- **size-3xl:** 2.75rem
- **size-4xl:** 4rem
- **tracking-display:** -0.055em
- **tracking-label:** 0.14em
- **leading-tight:** 0.96
- **leading-body:** 1.6

## Honest Contrast Ledger

10 pairs computed from hex (1 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| Case on Frost (`#0B0D10` on `#F2F6F8`) | 17.89:1 | PASS | Text at any size |
| Frost on Case (`#F2F6F8` on `#0B0D10`) | 17.89:1 | PASS | Text at any size |
| Graphite on Frost (`#45525B` on `#F2F6F8`) | 7.40:1 | PASS | Text at any size |
| Subtle on Frost (`#5E6D76` on `#F2F6F8`) | 4.92:1 | PASS | Text at any size |
| Muted on Case (`#9AA9B3` on `#0B0D10`) | 8.06:1 | PASS | Text at any size |
| Case on Signal (`#0B0D10` on `#D9FF43`) | 16.99:1 | PASS | Text at any size |
| Iris on Frost (`#5B4BE8` on `#F2F6F8`) | 5.34:1 | PASS | Text at any size |
| Clay on Frost (`#B23A1D` on `#F2F6F8`) | 5.49:1 | PASS | Text at any size |
| Mint on Case (`#7CF0C4` on `#0B0D10`) | 14.01:1 | PASS | Text at any size |
| Signal on Frost (fill only — never text) (`#D9FF43` on `#F2F6F8`) | 1.05:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.105** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.594 | 0.602 | 0.587 | 0.587 | PASS |
| Accent vs Ground | 0.182 | 0.181 | 0.105 | 0.105 | PASS |

