---
version: alpha
name: "Wildflower Wind"
description: "A meadow, caught in the act of scattering."
colors:
  ground: "#F7F0E4"
  plate: "#FFFCF6"
  ink: "#22181B"
  muted: "#6C5B57"
  wash: "#F2DBE8"
  signal: "#7C2A76"
  leaf: "#4F6238"
  gold: "#C8873A"
  sky: "#A9C4DC"
  primary: "#22181B"
  neutral: "#FFFCF6"
  tertiary: "#7C2A76"
  secondary: "#6C5B57"
typography:
  display-1:
    fontFamily: "Instrument Serif"
    fontWeight: 400
  display-2:
    fontFamily: "Instrument Serif"
    fontWeight: 400
  display-3:
    fontFamily: "Instrument Serif"
    fontWeight: 400
  title-1:
    fontFamily: "Instrument Sans"
    fontWeight: 600
  title-2:
    fontFamily: "Instrument Sans"
    fontWeight: 600
  body-1:
    fontFamily: "Instrument Sans"
    fontWeight: 400
  body-2:
    fontFamily: "Instrument Sans"
    fontWeight: 400
  caption:
    fontFamily: "Instrument Sans"
    fontWeight: 400
  label:
    fontFamily: "Instrument Sans"
    fontWeight: 600
  mono:
    fontFamily: "IBM Plex Mono"
    fontWeight: 400
  figure:
    fontFamily: "Instrument Sans"
    fontWeight: 500
rounded:
  xs: "0px"
  sm: "2px"
  md: "6px"
  lg: "12px"
  pill: "999px"
spacing:
  1: "2px"
  2: "4px"
  3: "8px"
  4: "12px"
  5: "16px"
  6: "24px"
  7: "32px"
  8: "48px"
  9: "64px"
  10: "96px"
  11: "128px"
omitted:
  - section: components
    reason: "component tokens live in the case CSS module, not tokens.json"
---

# Wildflower Wind

## Overview

A meadow, caught in the act of scattering.

Generated from `features/wildflower-wind/tokens.json`; edit the tokens, not this file.

## Colors

- **ground (#F7F0E4):** Sun-bleached stock. The page.
- **plate (#FFFCF6):** A sheet laid on the stock. Reading only.
- **ink (#22181B):** The shadow under the flowers. All text.
- **muted (#6C5B57):** Metadata, captions, second voice.
- **wash (#F2DBE8):** Petal tint. Surface only, never text.
- **signal (#7C2A76):** Cosmos, dried. The one accent — ≤8% of a viewport.
- **leaf (#4F6238):** Plate ink 2. Graphic and large type only.
- **gold (#C8873A):** Plate ink 3. Graphic only — fails as text.
- **sky (#A9C4DC):** Plate ink 4. Surface only — fails as text.

Role aliases added for tooling: `primary` = ink, `neutral` = plate, `tertiary` = signal, `secondary` = muted.

## Typography

- **display-1:** Instrument Serif.
- **display-2:** Instrument Serif.
- **display-3:** Instrument Serif.
- **title-1:** Instrument Sans.
- **title-2:** Instrument Sans.
- **body-1:** Instrument Sans.
- **body-2:** Instrument Sans.
- **caption:** Instrument Sans.
- **label:** Instrument Sans.
- **mono:** IBM Plex Mono.
- **figure:** Instrument Sans.

## Honest Contrast Ledger

15 pairs computed from hex (2 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| ink on the pane — body and display (`#2A1E33` on `#FBF9FF`) | 15.09:1 | PASS | text |
| ink on haze — body and display (`#2A1E33` on `#E7E3EE`) | 12.48:1 | PASS | text |
| muted on the pane — metadata (`#6B5E77` on `#FBF9FF`) | 5.75:1 | PASS | text |
| muted on haze — metadata (`#6B5E77` on `#E7E3EE`) | 4.76:1 | PASS | text |
| signal on the pane — accent text (`#8F2A90` on `#FBF9FF`) | 6.93:1 | PASS | text |
| signal on haze — accent text (`#8F2A90` on `#E7E3EE`) | 5.73:1 | PASS | text |
| glass on signal — button label (`#FBF9FF` on `#8F2A90`) | 6.93:1 | PASS | text |
| ink on petal — text on the tinted pane (`#2A1E33` on `#F4D9E8`) | 11.97:1 | PASS | text |
| haze on ink — type on the night field (`#E7E3EE` on `#2A1E33`) | 12.48:1 | PASS | text |
| leaf on haze — second tint, text-safe (`#4E6B52` on `#E7E3EE`) | 4.68:1 | PASS | text |
| gold on haze — graphic only (`#C8913F` on `#E7E3EE`) | 2.19:1 | FAIL | graphic |
| sky on haze — surface only (`#9EC3E0` on `#E7E3EE`) | 1.47:1 | FAIL | surface |
| ink on haze — dark scope body (`#F3ECF6` on `#141019`) | 16.23:1 | PASS | text |
| muted on the pane — dark scope metadata (`#B0A3BD` on `#241C2E`) | 6.89:1 | PASS | text |
| signal on haze — dark scope accent (`#D98AD8` on `#141019`) | 7.67:1 | PASS | text |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.215** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.230 | 0.215 | 0.253 | 0.215 | PASS |
| Accent vs Ground | 0.450 | 0.467 | 0.465 | 0.450 | PASS |
