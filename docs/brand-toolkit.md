<!-- Governed by Handbook §22 ("The repository is the agent's memory") and §26. -->

# Picor brand toolkit

**Version 1.2 · 2026-12-01 · Owner: Juan Torresel**

The brand's guidelines, and the production files that implement them. Before this file the site had
no reference for its logo, its red or its icons, and approximated all three — the result is measured
in [`brand-alignment.md`](brand-alignment.md).

- **The rules** are here.
- **The values** — every colour, size and asset path — are in [`brand/brand.json`](../brand/brand.json).
  Where this file and that one disagree, the JSON is right and this is a defect.
- **The files** are under [`brand/`](../brand/).

## What is in the repository, and what is deliberately not

**Decided 2026-11-30 by Juan Torresel: the production set is tracked here.** That reverses, for
`brand/` only, the rule in `.gitignore` that brand material is never published — so record what it
costs. The repository is the web root: **every file under `brand/` is served at its URL**, and the
repository itself is public. Nothing in the set is confidential: it is the logo the packaging and
the site already show.

What stays out, and stays ignored:

| Not tracked | Why |
|---|---|
| Print masters — the full-detail vector logotype (200 KB+ each), the 2048 px rasters | Weight with no use on a website. Held in the *Brand Kit* folder of Picor's Google Drive; ask Juan |
| The original photographic logo files | Source material, superseded by the vector redraw |
| Editable sources (`*.ai`, `*.psd`, `*.fig`), and anything under `Branding/` | Still excluded by `.gitignore`, unchanged |
| The illustrated manual (HTML and PDF) | It loads third-party fonts, which a new document here may not do (DEBT-04). This file is its content |

**`brand/` is a source, not a place the site reads from.** No page references it. A change that puts
the logo in the header copies the file into `images/` under the name the markup uses, in the same
commit — see the entries in `brand-alignment.md`. That duplication is deliberate: it keeps the
reference set stable while the site's own assets are renamed, re-encoded or versioned.

## The logo

Two parts, used together or apart.

- **The logotype** — "Picor" in brush lettering, where a chilli forms the stem of the *P*. The
  preferred form, used wherever the space allows.
- **The isotype** — a *P* whose stem is the chilli. For icons, avatars, favicons, stamps, and
  anywhere the logotype would fall below its minimum size.

The lettering is drawn, not typeset. **There is no font that produces it, and it is never recreated
with one.**

| Variant | File | Use on |
|---|---|---|
| Logotype, colour | `brand/logo/picor-color.svg` | Light surfaces |
| Logotype, white | `brand/logo/picor-white.svg` | Dark surfaces. The chilli stays red; only the lettering turns white |
| Logotype with tagline, colour | `brand/logo/picor-sabroso-color.svg` | Light surfaces, when the product name "Sabroso" belongs |
| Logotype with tagline, white | `brand/logo/picor-sabroso-white.svg` | Dark surfaces |
| Isotype, colour | `brand/isotype/isotype-color.svg` | Light surfaces |
| Isotype, white | `brand/isotype/isotype-white.svg` | Brand red, or any dark surface |
| Isotype, black | `brand/isotype/isotype-black.svg` | One-ink reproduction only |
| Isotype, favicon | `brand/isotype/isotype-favicon.svg` | **16–48 px only.** No highlight, thicker stem — the full isotype's detail turns to mush at that size |

All SVGs are flat fills — no gradients, filters or embedded rasters. The isotypes are under 10 KB;
the logotypes are 30–36 KB, which is what keeping the brush texture of the lettering costs.

### Clear space and minimum size

- **Clear space: 1X on every side**, where X is the height of the chilli's green cap. No text, edge
  or other mark enters it.
- **Isotype: 24 px** on screen, 10 mm in print.
- **Logotype: 120 px wide** on screen, 25 mm in print. Below that, use the isotype.

### Never

- Stretch it or change its proportions.
- Rotate or skew it — including as a hover effect.
- Recolour it.
- Add shadows, glows, gradients or outlines.
- Lower its opacity.
- Use the colour variant on a dark or low-contrast surface. That is what the white variant is for.
- Recreate the lettering with a font.

## Colour

| Name | Hex | RGB | CMYK | Use |
|---|---|---|---|---|
| **Rojo Picor** | `#EA0F17` | 234 · 15 · 23 | 0 · 94 · 90 · 8 | The brand red. Fills, the logo, large display text |
| Rojo sombra | `#BD0A10` | 189 · 10 · 16 | 0 · 95 · 92 · 26 | Shade inside the logo; hover and pressed states; small red text on light surfaces |
| Verde ají | `#469D32` | 70 · 157 · 50 | 55 · 0 · 68 · 38 | The chilli's cap, and nowhere else |
| Negro carbón | `#1A1A1A` | 26 · 26 · 26 | 0 · 0 · 0 · 90 | Text, dark surfaces |
| Blanco hueso | `#FAF6F1` | 250 · 246 · 241 | 0 · 2 · 4 · 2 | Base surface |

CMYK values are arithmetic conversions, for reference. **A print job is matched against a proof, not
against this table.**

The extended digital palette — rojo suave `#E8503A`, terracota `#C07A4B`, oliva `#6B7B3A`, crema
cálida `#F5EDE3` — is for interface use only. None of it appears in the logo.

### The red and contrast

Rojo Picor is a bright red, and it does not pass AA for body-size text on every surface:

| Text | On | Ratio | Small text |
|---|---|---|---|
| white | Rojo Picor | 4.59 | passes, narrowly |
| Rojo Picor | white | 4.59 | passes, narrowly |
| Rojo Picor | Blanco hueso | 4.26 | **fails** — use Rojo sombra (6.07) |
| Rojo Picor | Negro carbón | 3.80 | **fails** — use rojo suave (4.67) |

Large display text and fills are unaffected. The rule is about small text only.

## Typography

| Role | Family | Weights |
|---|---|---|
| Display, headings | Outfit | 700–900 |
| Body | Inter | 400–600 |
| Korean accent (고추가루) | Noto Serif KR | 400, 700 |

## Icons

`brand/icons/` holds the generated set: `favicon.ico` (16/32/48), `favicon-16x16.png` and
`favicon-32x32.png` from the favicon isotype, in colour on transparent, and `apple-touch-icon.png` (180),
`android-chrome-192x192.png` and `android-chrome-512x512.png` as the **white isotype on solid Rojo
Picor**. The last three are opaque on purpose: iOS paints transparency black.

The filenames match the ones the site already references, so applying them is a copy into place.

## Changing this

A change to the brand is a change to `brand/brand.json`, this file and the affected assets in one
commit, with the version raised. A logo file is replaced, never edited in place by hand: every one of
them was generated, and a hand-tuned path is the first thing the next regeneration loses.

## What these files are, and are not

Every logo here was **traced from a single 3508 px JPEG**, in which the logotype is about 1700 px
wide. No original design file was available. The chilli in the logotype is a flat redraw of the
photograph in that JPEG; the lettering is traced from the scan with its brush texture kept.

That is good enough for the site and for ordinary print. It is not a designer's master: **if the
original vector file is ever found, it replaces everything under `brand/logo/`.**

Version 1.2 (2026-12-01) retraced the logotypes — 1.1 had stair-stepped edges and a stray notch
where the chilli meets the *P* — and added the favicon isotype.
