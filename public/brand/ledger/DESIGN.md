---
version: alpha
name: "Ledger"
description: "Dashboard design system on shadcn/ui: one glass surface, one hairline grid, one harbor indigo signal colour, and a 14-step neutral ramp biased toward hue 267."
colors:
  lg-harbor-000: "#FFFFFF"
  lg-harbor-025: "#FAFBFE"
  lg-harbor-050: "#F3F5FB"
  lg-harbor-100: "#EDF0F8"
  lg-harbor-150: "#E7EBF6"
  lg-harbor-200: "#DCE2F0"
  lg-harbor-300: "#C3CCE0"
  lg-harbor-400: "#97A3C0"
  lg-harbor-500: "#5C6A8E"
  lg-harbor-600: "#47547A"
  lg-harbor-700: "#34406A"
  lg-harbor-800: "#1F2A4E"
  lg-harbor-900: "#0A1024"
  lg-harbor-950: "#050A14"
  lg-harbor-deep: "#001B3C"
  lg-indigo-100: "#E2E9FB"
  lg-indigo-200: "#B9C8EE"
  lg-indigo-300: "#93AEE6"
  lg-indigo-400: "#6A8DD8"
  lg-indigo-500: "#3D5FB8"
  lg-indigo-600: "#19398D"
  lg-indigo-700: "#142E73"
  lg-indigo-ring: "#324F9A"
  lg-teal-500: "#119B8E"
  lg-teal-400: "#2FB3A6"
  lg-crimson-600: "#9B0033"
  primary: "#050A14"
  neutral: "#FFFFFF"
  tertiary: "#9B0033"
  secondary: "#97A3C0"
typography:
  sans:
    fontFamily: "Geist Sans"
  mono:
    fontFamily: "Geist Mono"
rounded:
  base: "0.75rem"
  lg: "0.75rem"
---

# Ledger

## Overview

Dashboard design system on shadcn/ui: one glass surface, one hairline grid, one harbor indigo signal colour, and a 14-step neutral ramp biased toward hue 267.

Generated from `src/features/ledger/tokens.json` (or `features/ledger/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **lg-harbor-000 (#FFFFFF):** Brand primitive
- **lg-harbor-025 (#FAFBFE):** Brand primitive
- **lg-harbor-050 (#F3F5FB):** Brand primitive
- **lg-harbor-100 (#EDF0F8):** Brand primitive
- **lg-harbor-150 (#E7EBF6):** Brand primitive
- **lg-harbor-200 (#DCE2F0):** Brand primitive
- **lg-harbor-300 (#C3CCE0):** Brand primitive
- **lg-harbor-400 (#97A3C0):** Brand primitive
- **lg-harbor-500 (#5C6A8E):** Brand primitive
- **lg-harbor-600 (#47547A):** Brand primitive
- **lg-harbor-700 (#34406A):** Brand primitive
- **lg-harbor-800 (#1F2A4E):** Brand primitive
- **lg-harbor-900 (#0A1024):** Brand primitive
- **lg-harbor-950 (#050A14):** Brand primitive
- **lg-harbor-deep (#001B3C):** Brand primitive
- **lg-indigo-100 (#E2E9FB):** Brand primitive
- **lg-indigo-200 (#B9C8EE):** Brand primitive
- **lg-indigo-300 (#93AEE6):** Brand primitive
- **lg-indigo-400 (#6A8DD8):** Brand primitive
- **lg-indigo-500 (#3D5FB8):** Brand primitive
- **lg-indigo-600 (#19398D):** Brand primitive
- **lg-indigo-700 (#142E73):** Brand primitive
- **lg-indigo-ring (#324F9A):** Brand primitive
- **lg-teal-500 (#119B8E):** Brand primitive
- **lg-teal-400 (#2FB3A6):** Brand primitive
- **lg-crimson-600 (#9B0033):** Brand primitive

## Typography

- **sans:** Geist Sans
- **mono:** Geist Mono

## Honest Contrast Ledger

1 pairs computed from hex (1 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| chart-4 #b9c8ee on panel (`#B9C8EE` on `#FFFFFF`) | 1.67:1 | FAIL | Wash / fill / graphic only — never body type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.623** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.639 | 0.637 | 0.623 | 0.623 | PASS |
| Accent vs Ground | 0.639 | 0.637 | 0.623 | 0.623 | PASS |

