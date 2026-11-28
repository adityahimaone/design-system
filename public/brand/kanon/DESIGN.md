---
version: alpha
name: "Kanon"
description: "Kanon is the studio shell importing Serenica as its house system so studio and flagship case never drift."
colors:
  paper: "#F4F2E9"
  chalk: "#E9ECE3"
  haze: "#DCE2D3"
  sage: "#B7C2AB"
  moss: "#7D8F63"
  clover: "#556A33"
  deep: "#415325"
  ground: "#253019"
  ink: "#11140D"
  umber: "#3B4234"
  marigold: "#D99A2B"
  glow: "#FFFBEF"
  primary: "#11140D"
  neutral: "#FFFBEF"
  tertiary: "#556A33"
  secondary: "#B7C2AB"
typography:
  font-display:
    fontFamily: "Instrument Serif"
  font-reading:
    fontFamily: "Inter Tight"
  font-mono:
    fontFamily: "Geist Mono"
---

# Kanon

## Overview

Kanon is the studio shell importing Serenica as its house system so studio and flagship case never drift.

Generated from `src/features/kanon/tokens.json` (or `features/kanon/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **paper (#F4F2E9):** Uncoated stock — the page ground
- **chalk (#E9ECE3):** Pale sky — plates, bands, cards
- **haze (#DCE2D3):** Mist between two ridges
- **sage (#B7C2AB):** Farthest ridge, seen through air
- **moss (#7D8F63):** Mid ridge — rules, graphic fill
- **clover (#556A33):** Near ridge — the loud green
- **deep (#415325):** Deep band, before the ground
- **ground (#253019):** The footer ground
- **ink (#11140D):** Every word, the mark, the rules
- **umber (#3B4234):** Second ink — captions, labels
- **marigold (#D99A2B):** The one accent — the action only
- **glow (#FFFBEF):** Sky wash — graphic fill only

## Typography

- **font-display:** Instrument Serif
- **font-reading:** Inter Tight
- **font-mono:** Geist Mono

## Honest Contrast Ledger

14 pairs computed from hex (3 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| #11140D on #F4F2E9 (`#11140D` on `#F4F2E9`) | 16.57:1 | PASS | Body copy, headlines, every word on the page |
| #3B4234 on #F4F2E9 (`#3B4234` on `#F4F2E9`) | 9.29:1 | PASS | Secondary copy, captions, ledger labels |
| #11140D on #E9ECE3 (`#11140D` on `#E9ECE3`) | 15.55:1 | PASS | Type on the pale sky plate |
| #11140D on #DCE2D3 (`#11140D` on `#DCE2D3`) | 14.04:1 | PASS | Type in the mist band |
| #11140D on #D99A2B (`#11140D` on `#D99A2B`) | 7.62:1 | PASS | Label on the primary action |
| #F4F2E9 on #253019 (`#F4F2E9` on `#253019`) | 12.36:1 | PASS | Footer type on the darkened ground |
| #E9ECE3 on #253019 (`#E9ECE3` on `#253019`) | 11.60:1 | PASS | Muted footer links on the ground |
| #D99A2B on #253019 (`#D99A2B` on `#253019`) | 5.68:1 | PASS | The action, on the closing band |
| #11140D on #B7C2AB (`#11140D` on `#B7C2AB`) | 10.02:1 | PASS | Type on the far ridge |
| #F4F2E9 on #556A33 (`#F4F2E9` on `#556A33`) | 5.36:1 | PASS | Type on the near ridge |
| #7D8F63 on #F4F2E9 (`#7D8F63` on `#F4F2E9`) | 3.13:1 | FAIL | Ridge ink on stock — graphic only, never type |
| #B7C2AB on #F4F2E9 (`#B7C2AB` on `#F4F2E9`) | 1.65:1 | FAIL | Far ridge on stock — graphic only, never type |
| #D99A2B on #F4F2E9 (`#D99A2B` on `#F4F2E9`) | 2.18:1 | FAIL | The accent on stock — graphic only, never type |
| #11140D on #FFFBEF (`#11140D` on `#FFFBEF`) | 17.97:1 | PASS | Type on the sky wash |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.233** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.559 | 0.554 | 0.546 | 0.546 | PASS |
| Accent vs Ground | 0.262 | 0.265 | 0.233 | 0.233 | PASS |

