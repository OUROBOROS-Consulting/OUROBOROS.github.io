---
version: 1
name: ouroborOS Consulting
description: Dark editorial identity for private AI, data privacy, and consulting.
colors:
  canvas: "var(--md-sys-color-background)"
  surface: "var(--md-sys-color-surface)"
  text: "var(--md-sys-color-on-surface)"
  muted: "var(--md-sys-color-on-surface-variant)"
  primary: "var(--md-sys-color-primary)"
  secondary: "var(--md-sys-color-secondary)"
typography:
  display:
    fontFamily: "var(--font-mono)"
  body:
    fontFamily: "var(--font-sans)"
  technical:
    fontFamily: "var(--font-mono)"
spacing:
  xs: "var(--md-sys-spacing-xs)"
  sm: "var(--md-sys-spacing-sm)"
  md: "var(--md-sys-spacing-md)"
  lg: "var(--md-sys-spacing-lg)"
  xl: "var(--md-sys-spacing-xl)"
rounded:
  sm: "var(--site-radius-sm)"
  md: "var(--site-radius-md)"
  full: "var(--site-radius-full)"
motion:
  interaction: "var(--site-motion-interaction-duration)"
  reduced: "var(--site-motion-reduced-duration)"
components:
  button:
    backgroundColor: "var(--site-action-surface)"
    textColor: "var(--site-action-text)"
  banner:
    backgroundColor: "var(--site-action-surface)"
    textColor: "var(--site-action-text)"
    padding: "{spacing.sm} {spacing.md}"
  card:
    backgroundColor: "var(--site-card-surface)"
---

# Visual system

The canonical Sass tokens and themes live in `_sass/design/`. Import
`design/tokens`; do not redeclare token values or introduce a parallel palette.
The site defaults to a dark theme and supports the light theme through the
existing theme toggle.

Use the existing editorial typography, semantic color tokens, and spacing scale.
Keep decoration structural and restrained. Avoid flicker and non-essential
animation; honor `prefers-reduced-motion`. Decorative effects must not obscure
content or controls.

Headers, card titles, category labels, metadata, and buttons use Kode Mono.
Body copy and card descriptions use Syne. Spectral is retired. Do not use a
serif face. `--font-serif` remains only as a legacy alias for Kode Mono.

Palette (canonical values in `_sass/primitives/_colors.scss`):
canvas `#000000`, card and surface `#191B1C`, text `#E8E6E3`, headings
`#FFFFFF`, secondary text `#8E8E8E`. Gold `#DDCBA3` is the only accent, with
black text (`#000000`) on it. Muted gold is `#A68E6B`. Use one gold element per
layout. The only gradient is the depth gradient, `#191B1C` to `#000000` at 135
degrees.

Spacing uses an 8px base unit. Radius steps are 1, 2, 4, 6, and 8px; use the
full radius only for pills. Brightness rises toward the priority element.

Do not use emoji or dingbats. Do not use glassmorphism or stock gradients.

Filled buttons and every banner variant use the fixed gold action surface
(`--site-action-surface`, `#DDCBA3`) with black text (`--site-action-text`) in
both themes. All card surfaces use the fixed dark surface (`--site-card-surface`,
`#191B1C`) in either theme, with light text for contrast. The site banner is
opt-in. Its CRT test is a static scanline overlay using the banner's current text
color; it must not alter content, link behavior, or layout.
