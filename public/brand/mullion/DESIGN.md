---
version: alpha
name: "Mullion"
description: "Whole floors in glass towers, handed over fitted. A hazy sky behind a translucent pane, real 26px backdrop blur, a 22px squircle, and one red sampled off the bus in the second photograph."
colors:
  sky: "#DEE1E6"
  haze: "#F4F6F9"
  veil: "#FFFFFF"
  mist: "#C9D4DF"
  steel: "#7C8B9C"
  slate: "#4B5866"
  ink: "#0E1620"
  bus: "#B01B26"
  flare: "#E23B3B"
  glow: "#A8CDEA"
  deep: "#08101A"
  deep-plate: "#111C28"
  primary: "#08101A"
  neutral: "#FFFFFF"
  tertiary: "#B01B26"
  secondary: "#7C8B9C"
typography:
  font-display:
    fontFamily: "Sora"
  font-reading:
    fontFamily: "Schibsted Grotesk"
  font-mono:
    fontFamily: "Geist Mono"
---

# Mullion

## Overview

Whole floors in glass towers, handed over fitted. A hazy sky behind a translucent pane, real 26px backdrop blur, a 22px squircle, and one red sampled off the bus in the second photograph.

Generated from `src/features/mullion/tokens.json` (or `features/mullion/tokens.json`); edit the spec or tokens, not this file.

## Colors

- **sky (#DEE1E6):** The hazy sky — the day ground, sampled from the hero
- **haze (#F4F6F9):** Light bloom behind a pane
- **veil (#FFFFFF):** The pane itself — always translucent
- **mist (#C9D4DF):** The blue in the glass — fill only
- **steel (#7C8B9C):** The mullion frame — rules and graphic marks
- **slate (#4B5866):** Secondary text, captions
- **ink (#0E1620):** Type on glass — never pure black
- **bus (#B01B26):** The bus — the one accent, and the only warm object in the photographs
- **flare (#E23B3B):** The lit panel of the bus — fill only
- **glow (#A8CDEA):** Specular edge on glass, and the signal at night
- **deep (#08101A):** The city after dark — night ground
- **deep-plate (#111C28):** A pane against the night ground

## Typography

- **font-display:** Sora
- **font-reading:** Schibsted Grotesk
- **font-mono:** Geist Mono

## Honest Contrast Ledger

15 pairs computed from hex (6 published FAIL pair(s) < 4.5:1):

| Pair | Ratio | Verdict | Permitted Job |
|---|---:|---|---|
| ink on sky (`#0E1620` on `#DEE1E6`) | 13.88:1 | PASS | Text at any size |
| ink on haze (`#0E1620` on `#F4F6F9`) | 16.80:1 | PASS | Text at any size |
| slate on sky (`#4B5866` on `#DEE1E6`) | 5.55:1 | PASS | Text at any size |
| bus on sky (`#B01B26` on `#DEE1E6`) | 5.29:1 | PASS | Text at any size |
| bus on haze (`#B01B26` on `#F4F6F9`) | 6.40:1 | PASS | Text at any size |
| ink on glow (`#0E1620` on `#A8CDEA`) | 10.90:1 | PASS | Text at any size |
| haze on deep (`#F4F6F9` on `#08101A`) | 17.64:1 | PASS | Text at any size |
| glow on deep (`#A8CDEA` on `#08101A`) | 11.45:1 | PASS | Text at any size |
| glow on deep-plate (`#A8CDEA` on `#111C28`) | 10.31:1 | PASS | Text at any size |
| steel on sky (`#7C8B9C` on `#DEE1E6`) | 2.66:1 | FAIL | Graphic only — never type |
| veil on sky (`#FFFFFF` on `#DEE1E6`) | 1.31:1 | FAIL | Graphic only — never type |
| mist on sky (`#C9D4DF` on `#DEE1E6`) | 1.15:1 | FAIL | Graphic only — never type |
| flare on sky (`#E23B3B` on `#DEE1E6`) | 3.25:1 | FAIL | Rules, fills, graphic marks |
| bus on deep (`#B01B26` on `#08101A`) | 2.76:1 | FAIL | Graphic only — never type |
| deep-plate on deep (`#111C28` on `#08101A`) | 1.11:1 | FAIL | Graphic only — never type |

## CVD Safety Gate

Deuteranopia, Protanopia, and Tritanopia simulated in OKLab across 2 pair(s) (threshold: ΔE_OK ≥ 0.045). Minimum ΔE_OK = **0.288** — **PASS**.

| Pair | Deuteranopia ΔE_OK | Protanopia ΔE_OK | Tritanopia ΔE_OK | Min ΔE_OK | Status |
|---|---:|---:|---:|---:|---|
| Accent vs Ink | 0.307 | 0.288 | 0.338 | 0.288 | PASS |
| Accent vs Ground | 0.428 | 0.448 | 0.452 | 0.428 | PASS |

