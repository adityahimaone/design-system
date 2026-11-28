# Serenica — agent spec (Case 23)

**Surface:** Paper & ink · **Rail:** B (200px contents list) · **Hero:** C, relation `below` · **Physics:** 0px radius, 1px rules, no shadow at rest.
**Scope:** dual — daylight field (`:root`) and night field (`[data-sr='night']`) over shared primitives.
**Footer:** F3, frozen specimen — the same six ridges at seed 3, held still.

## Rules an agent must not break
1. One accent only: `--sr-marigold` appears on the primary action and nowhere else on the first screen.
2. No gradients except the footer scrim, drawn in the ground colour, and no shadow at rest. A printed sheet casts nothing.
3. No mono outside code, the rail number, tabular figures and the one data stamp on the field.
4. Petal cuts are the mark. Never outline the rosette in a thin stroke, never redraw it as eight ellipses.
5. Below 24px swap to `mark-compact.svg`; it is a separate drawing with four wide cuts.
6. The field is six ridges, back to front, from `sage` to `ground`. Fewer than six and it reads as a hill, not a range.
7. Failing pairs (see tokens.json) are graphic only. Never set type in `moss`, `sage`, `marigold` or `glow`.

## Tokens
Layer 1 `--sr-<material>` never flips. Layer 2 `--sr-bg-*`, `--sr-ink-*`, `--sr-line-*`, `--sr-accent` is the only scope that moves. Layer 3 `--sr-button-*`, `--sr-field-*`, `--sr-chip-*` is where a component learns its recipe.

## Cast
`ridge` `petal` `stem` `mist` `hour` `hold` — one cut line, one flat fill, one job each.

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
