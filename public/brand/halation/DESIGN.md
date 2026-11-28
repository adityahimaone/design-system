---
version: alpha
name: "Halation"
description: "Light does not stop at the edge of what it lights."
colors:
  porcelain: "#FDF1EC"
  shell: "#FFFAF7"
  wash: "#F8DCD8"
  ink: "#1C0B10"
  mute: "#74545F"
  coral: "#FF4A34"
  coral-deep: "#B01F2D"
  ember: "#F2892F"
  lilac: "#CBB0D8"
  obsidian: "#0B0409"
  wine: "#240309"
  chalk: "#FBEAE6"
  mute-night: "#A98E97"
  coral-light: "#FF8F7D"
  crimson: "#8F1026"
  moss: "#24604B"
  danger-night: "#FF9AA6"
  success-night: "#86D3AE"
  primary: "#0B0409"
  neutral: "#FFFAF7"
  tertiary: "#FF4A34"
  secondary: "#74545F"
typography:
  display:
    fontFamily: "Syne"
  reading:
    fontFamily: "Schibsted Grotesk"
  mono:
    fontFamily: "Geist Mono"
rounded:
  rib: "3px"
  crop: "8px"
  pane: "14px"
  sheet: "22px"
  pill: "999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
  8: "72px"
  9: "112px"
omitted:
  - section: components
    reason: "component tokens live in the case CSS module, not tokens.json"
---

# Halation

## Overview

Light does not stop at the edge of what it lights.

Generated from `features/halation/tokens.json`; edit the tokens, not this file.

## Colors

- **porcelain (#FDF1EC):** Core · page ground, the warm light surface
- **shell (#FFFAF7):** Core · solid plate under small type
- **wash (#F8DCD8):** Core · raised pane, one tint step over the ground
- **ink (#1C0B10):** Core · body ink and the pane body
- **mute (#74545F):** Core · secondary text, metadata, labels
- **coral (#FF4A34):** Signal · the escaping light — graphic only, never type on porcelain
- **coral-deep (#B01F2D):** Signal · the same light at text weight
- **ember (#F2892F):** Material · second stop of the spectrum
- **lilac (#CBB0D8):** Material · third, cool stop of the spectrum
- **obsidian (#0B0409):** Night · page ground, the blue-black the ember falls into
- **wine (#240309):** Night · solid plate and pane body
- **chalk (#FBEAE6):** Night · body ink
- **mute-night (#A98E97):** Night · secondary text
- **coral-light (#FF8F7D):** Night · the signal, lifted so it reads on wine
- **crimson (#8F1026):** State · error, cooler than the signal so it is not mistaken for brand
- **moss (#24604B):** State · success, the palette's only cool note
- **danger-night (#FF9AA6):** State · error on wine
- **success-night (#86D3AE):** State · success on wine

Role aliases added for tooling: `primary` = obsidian, `neutral` = shell, `tertiary` = coral, `secondary` = mute.

## Typography

- **display:** Syne.
- **reading:** Schibsted Grotesk.
- **mono:** Geist Mono.

## Honest Contrast Ledger

20 pairs computed from hex (4 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| ink on shell (`#1C0B10` on `#FFFAF7`) | 18.35:1 | PASS | Body and display type on a solid plate |
| ink on porcelain (`#1C0B10` on `#FDF1EC`) | 17.17:1 | PASS | Body type on the page ground |
| ink on wash (`#1C0B10` on `#F8DCD8`) | 14.68:1 | PASS | Type on a raised pane |
| mute on shell (`#74545F` on `#FFFAF7`) | 6.38:1 | PASS | Metadata and labels on a plate |
| mute on porcelain (`#74545F` on `#FDF1EC`) | 5.97:1 | PASS | Metadata on the ground |
| coral-deep on shell (`#B01F2D` on `#FFFAF7`) | 6.58:1 | PASS | Links and accent text on a plate |
| coral-deep on porcelain (`#B01F2D` on `#FDF1EC`) | 6.16:1 | PASS | Accent text on the ground |
| ink on coral (`#1C0B10` on `#FF4A34`) | 5.69:1 | PASS | The primary button: ink on the signal |
| crimson on shell (`#8F1026` on `#FFFAF7`) | 8.93:1 | PASS | Error text and border |
| moss on shell (`#24604B` on `#FFFAF7`) | 7.11:1 | PASS | Success text and border |
| chalk on obsidian (`#FBEAE6` on `#0B0409`) | 17.40:1 | PASS | Night body type on the page |
| chalk on wine (`#FBEAE6` on `#240309`) | 16.50:1 | PASS | Night type on a plate |
| mute-night on wine (`#A98E97` on `#240309`) | 6.41:1 | PASS | Night metadata |
| coral-light on wine (`#FF8F7D` on `#240309`) | 8.68:1 | PASS | Night accent text and links |
| lilac on wine (`#CBB0D8` on `#240309`) | 9.84:1 | PASS | Night material note |
| ember on obsidian (`#F2892F` on `#0B0409`) | 8.11:1 | PASS | Night material note |
| coral on shell (`#FF4A34` on `#FFFAF7`) | 3.23:1 | FAIL | FORBIDDEN as type. Graphic only: the spill, a 3px rule, a mark fill, a chart series |
| coral on porcelain (`#FF4A34` on `#FDF1EC`) | 3.02:1 | FAIL | FORBIDDEN as type. Graphic only — this is the published failure of the system |
| ember on shell (`#F2892F` on `#FFFAF7`) | 2.41:1 | FAIL | FORBIDDEN as type on a light plate. Ember is a field colour and a night note only |
| lilac on shell (`#CBB0D8` on `#FFFAF7`) | 1.89:1 | FAIL | FORBIDDEN as type on a light plate. Lilac is a field note only |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.316** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.502 | 0.483 | 0.515 | 0.483 | PASS |
| Accent vs Ground | 0.316 | 0.336 | 0.349 | 0.316 | PASS |
