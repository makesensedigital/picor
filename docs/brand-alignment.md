<!-- Governed by Handbook §22 ("The repository is the agent's memory") and §26. -->

# Brand alignment — what the home owes the brand toolkit

**Measured 2026-11-30 · against Picor Brand Toolkit v1.0 (2026-11-30) · commit `1e2fd8e` · nothing in the site was changed by this file**

Picor had no brand guidelines until 2026-11-30. The site went live in April, so everything it does
with the logo, the red and the icons was an approximation made without a reference. **None of it was
a mistake when it was written.** The toolkit now exists, and this file is the measurement of the gap.

**This is a register of pending work, not a record of work done.** Every entry below is still true
of the published site. An entry moves to *Applied* in the commit that fixes it, never before.

**The gate cannot see any of this.** No check compares a colour or a logo against a guideline, so a
green run says nothing about brand compliance in either direction. The acceptance line of each entry
is the only test there is.

## Where the source of truth lives

**In this repository, since 2026-11-30**: the rules in [`brand-toolkit.md`](brand-toolkit.md), the
values in [`brand/brand.json`](../brand/brand.json), the production files under `brand/`. Print
masters and editable sources stay out — the toolkit says which, and why.

Two consequences for whoever implements an entry:

- **Copy the production file; do not redraw it.** Every asset named below already exists under
  `brand/` at the right size. Recreating a logo from a description is precisely how the site arrived
  at the approximations recorded here.
- **`brand/` is a source, not a place the site reads from.** The asset is copied into `images/`
  under the name the markup uses, in the same commit as the markup that references it. The orphan
  check fails on an image nothing references, and its mirror fails on a reference to a file that is
  not there. Neither order works on its own.

## The tokens the toolkit declares

| Token | Value | Use |
|---|---|---|
| Rojo Picor | `#EA0F17` | The brand red. Fills, the logo, large display text |
| Rojo sombra | `#BD0A10` | Shade inside the logo; hover and pressed states; **small red text on light surfaces** |
| Verde ají | `#469D32` | The chilli's cap in the logo, and nowhere else |
| Negro carbón | `#1A1A1A` | Text, dark surfaces — already `--carbon` |
| Blanco hueso | `#FAF6F1` | Base surface — already `--cream` |

Display **Outfit**, body **Inter**, Korean accent **Noto Serif KR** — all three already in use.
The logotype is custom lettering, not a typeface, and is **never set in a font**.

### Contrast — measured, because the red cannot simply be swapped

Computed with the WCAG 2.x relative-luminance formula. AA for body-size text is 4.5:1.

| Foreground | Background | Ratio | AA, small text |
|---|---|---|---|
| `#FFFFFF` | `#EA0F17` | 4.59 | passes, narrowly |
| `#EA0F17` | `#FFFFFF` | 4.59 | passes, narrowly |
| `#EA0F17` | `#FAF6F1` (cream) | **4.26** | **fails** |
| `#BD0A10` | `#FAF6F1` (cream) | 6.07 | passes |
| `#EA0F17` | `#1A1A1A` (carbon) | **3.80** | **fails** |
| `#E8503A` (`--red-soft`) | `#1A1A1A` (carbon) | 4.67 | passes |
| `#C62828` (today) | `#FAF6F1` (cream) | 5.23 | passes |
| `#C62828` (today) | `#1A1A1A` (carbon) | 3.10 | fails — **already, today** |

**Replacing `#C62828` with `#EA0F17` everywhere lowers the contrast of small red text on cream from
5.23 to 4.26.** The accessibility floor in `lighthouserc.json` is 0.95, set from a measured 97; a blind
find-and-replace is the likeliest way to spend that margin. BRAND-01 says what to do instead.

---

## Pending

| # | What the home does today | What the toolkit requires | Where | Acceptance |
|---|---|---|---|---|
| **BRAND-01** | **The brand red is `#C62828`**, a darker and duller red than the logo's. `--red-deep` is `#8E0000`. The literal also survives outside the tokens: 11 × `rgba(198, 40, 40, …)` and one hard-coded `background: #C62828` on `.skip-link` | `--red-vibrant: #EA0F17` · `--red-deep: #BD0A10` · `--red-glow` and every `rgba(198, 40, 40, a)` become `rgba(234, 15, 23, a)` with the same alpha · `.skip-link` uses the token. **Keep `--red-soft: #E8503A`** as the red for small text on carbon, where it already is and where `#EA0F17` fails. **Add `--red-text: #BD0A10`** and move every *small-text* use of `--red-vibrant` on a light surface onto it | `style.css` 11–14, 48, 255, 512, 536–537, 664, 987, 1390, 1469–1470, 2502. The 9 `color: var(--red-vibrant)` rules (177, 364, 584, 623, 718, 1607, 1645, 2195, 2241) each need reading: fill or large display text keeps the token, small text on cream or white moves to `--red-text` | No `C62828`, `8E0000` or `198, 40, 40` left in `style.css`. Lighthouse accessibility does not drop below its floor. Buttons, labels and the comparison block checked on a real handset |
| **BRAND-02** | **`theme-color` is `#C62828`** in three documents and the manifest, so the browser chrome on Android is a different red from the page under it | `#EA0F17` in all four | `index.html` 40 · `privacy.html` 14 · `404.html` 10 and its inline `--rojo` at 19 · `site.webmanifest` `theme_color` | One red across chrome, page and installed icon |
| **BRAND-03** | **The header and footer logo is a reconstruction, not the logo.** `images/ui-logo-picor.svg` is a generic pepper with gradients (`#D42030` → `#FF5A65`, greens `#6dc14d` / `#2f7d28`) that match no brand colour, followed by the letters "icor" **typeset in Berkshire Swash**. The toolkit forbids recreating the logotype with a font, and forbids gradients and effects on it. On hover the mark **rotates 2°**, which the toolkit also forbids | The real logotype as **one SVG**, white variant, since the nav and the footer are both dark surfaces (`brand/logo/picor-white.svg`, 30 KB, flat fills only). The `.brand-logo__word` / `__i` / `__cor` spans go away with the font. Keep `aria-label="Picor"` and the `.sr-only` text — the image stays decorative (`alt=""`) because the name is already announced once. Minimum rendered width **120 px**; clear space of one cap-height on every side; no transform on hover beyond opacity | `index.html` 97–106 and 921–930 · `style.css` 328–395 (`.brand-logo*`), 1684 · then remove `Berkshire+Swash` from the font request at `index.html` 32 and `--font-brand` at `style.css` 37. **`--font-brand` has a second user**: the decorative quote mark on `.testimonial-card::before` (1895) — move it to `--font-display` | The header shows the same mark as the packaging. No `Berkshire` anywhere in `index.html` or `style.css`. One font family fewer on first render, which is progress on DEBT-04, not a substitute for it |
| **BRAND-04** | **The favicon and app icons are a second, different redraw** — a "P" with its own gradients (`#ff2a2f` → `#e00011`, `#ff2333`, `#cc0012`) and a leaf shape that is not the isotype's | Replace all of them from `brand/icons/` and `brand/isotype/isotype-favicon.svg`, **keeping every filename** so no markup changes: `images/ui-favicon.svg` (flat `#EA0F17` + `#469D32`), `favicon.ico` (16/32/48), `images/favicon-16x16.png`, `images/favicon-32x32.png`, `images/apple-touch-icon.png` (180), `images/android-chrome-192x192.png`, `images/android-chrome-512x512.png`. The touch and Android icons are the **white isotype on solid `#EA0F17`**, opaque — iOS paints transparency black. `background_color` in the manifest follows them | `favicon.ico` · `images/` · `site.webmanifest` | The tab icon, the home-screen icon and the header logo are recognisably the same mark. **Icons are cached hard and DEBT-12 means nothing is versioned** — a returning visitor may keep the old one for weeks, and that is expected, not a failed deploy |
| **BRAND-05** | **Secondary documents carry the same drift.** `flyer-b2b.html` has 16 × `#C62828` and 3 × `#E8503A` as literals, loads Berkshire Swash (8) and typesets the logo with it (98, 103), and references `images/ui-logo-picor.svg` (501). `404.html` and `privacy.html` are covered by BRAND-02 | Same tokens and the same logotype as the home. On the flyer's light header use the colour variant (`brand/logo/picor-color.svg`) | `flyer-b2b.html` | **`images/ui-logo-picor.svg` is deleted only in the commit that removes its last reference**, which is this one — the flyer is still sent to prospects (see DEBT-03), and a file deleted while the flyer points at it is the broken render that entry already paid for once |

## Recorded as compliant — so nobody "fixes" it

| What | Why it stands |
|---|---|
| Outfit, Inter and Noto Serif KR | Exactly the toolkit's system. No change beyond removing Berkshire Swash in BRAND-03 |
| `--carbon` `#1A1A1A` and `--cream` `#FAF6F1` | Already the toolkit's values |
| `--terracota`, `--olive` and their soft variants | Listed in the toolkit as the extended digital palette. They are interface colours, not brand colours, and stay |
| `#25D366` on the WhatsApp controls | A third party's brand colour on a third party's control. Not ours to restyle |
| `images/social-card.jpg` | A photograph of the real package, which carries the real printed logo. If it is ever regenerated, it uses the full lockup with its clear space, and it stays a JPEG for the reason recorded under DEBT-02 |

## Order of work, and what must travel together

1. **BRAND-02** alone. Four literals, no visual risk. A good first commit.
2. **BRAND-01**. One commit, with the handset pass. Do not split the token change from the
   `--red-text` moves: between the two, the site ships failing contrast.
3. **BRAND-03 with BRAND-05**. They share the asset and the deletion of `ui-logo-picor.svg`; doing
   one without the other leaves either an orphan or a missing file.
4. **BRAND-04**. Independent of the rest, binary files only.

Each is a pull request with a body that says why, per OPEN-04's default. After any of them:
`node scripts/ratchet.mjs`, and `--update` only if a recorded finding actually fell.

## Applied

*Nothing yet.*
