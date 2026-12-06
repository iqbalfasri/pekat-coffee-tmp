---
name: Pekat Coffee
description: "Diagram Alur Seduh spec-sheet world: graph-paper field, shared hairlines, squared corners, one amber signal."
colors:
  canvas: "light-dark(#fafaf7, #171512)"
  field: "light-dark(#ffffff, #211d18)"
  ink: "light-dark(#1c1b17, #f3efe4)"
  muted: "light-dark(#5f594d, #aba190)"
  hairline: "light-dark(rgba(28, 27, 23, 0.16), rgba(243, 239, 228, 0.18))"
  grid-line: "light-dark(rgba(28, 27, 23, 0.07), rgba(243, 239, 228, 0.06))"
  signal: "light-dark(#b45309, #f2b33d)"
  on-signal: "light-dark(#ffffff, #201a12)"
  surface-muted: "light-dark(rgba(28, 27, 23, 0.05), rgba(243, 239, 228, 0.06))"
  accent-muted: "light-dark(rgba(180, 83, 9, 0.12), rgba(242, 179, 61, 0.16))"
  border-strong: "light-dark(rgba(28, 27, 23, 0.32), rgba(243, 239, 228, 0.34))"
  text-disabled: "light-dark(rgba(28, 27, 23, 0.45), rgba(243, 239, 228, 0.45))"
  inverted: "light-dark(#1c1b17, #f3efe4)"
  overlay: "light-dark(rgba(28, 20, 12, 0.45), rgba(0, 0, 0, 0.6))"
typography:
  display:
    fontFamily: "Outfit, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "43px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Outfit, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Outfit, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "27px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Outfit, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Outfit, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.08em"
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  sm: "2px"
  md: "2px"
  lg: "2px"
  xl: "2px"
  full: "9999px"
  none: "0px"
spacing:
  xxs: "2px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  "2xl": "24px"
  "3xl": "32px"
  "4xl": "40px"
  "5xl": "48px"
  "6xl": "64px"
  "7xl": "80px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.sm}"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.sm}"
  button-ghost:
    textColor: "{colors.signal}"
    rounded: "{rounded.sm}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  button-tertiary:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  chip-neutral:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
  chip-selected:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.sm}"
  input-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  card-recipe:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 0px"
  fab-recipes:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.md}"
    padding: "0px 20px"
    height: "52px"
  nav-bottom:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
  switch-checked:
    backgroundColor: "{colors.signal}"
    rounded: "{rounded.full}"
  spec-cell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    padding: "12px"
---

# Design System: Pekat Coffee

## Overview

**Creative North Star: "The Brew Spec Sheet"**

Home opens on the next brew as a spec sheet: a giant recipe name, six measured cells (Biji · Dosis · Air · Rasio · Suhu · Giling), and one full-width amber start. The whole app sits on a single graph-paper field drawn edge to edge, so every screen reads as one continuous sheet of engineering paper rather than a stack of cards. The palette and squared geometry were promoted app-wide from home through the global CSS variable layer; page layouts outside home did not change.

The world is warm, technical, and quiet. Warm paper neutrals and ink do almost all the work; hairlines, not shadows, separate things. Hierarchy comes from scale — one display-size token tops the system — never from color, because the only saturated color is the single amber signal. Density is kitchen-first: 44px minimum touch targets, one-handed reach, numbers readable at a glance in Bahasa Indonesia.

Rejected on purpose: the generic method-card list as the first viewport, decorative timelines, soft shadow cards, and the previous Butter blue/cream stops. The Butter theme still ships underneath (fonts and un-overridden library internals) but its colors lose to the app layer at every seam the app controls.

**Key Characteristics:**

- One graph-paper field (24px grid) edge to edge; flat canvas, no section backgrounds breaking the sheet
- Shared 1px hairline cells — grids divide by background gap, never double borders
- Squared corners everywhere (2px) except functional pills and dots
- No shadow cards; elevation is reserved for nav, sheets, FAB, and the desktop frame
- One amber signal app-wide; scale carries hierarchy, color only marks action/selection
- JetBrains Mono reserved for measured data; tabular figures on spec values and meta lines

## Colors

A warm paper-and-ink palette with exactly one amber accent; light and dark are `light-dark()` pairs defined once as `--home-*` variables in `src/styles/global.css` (`@layer app`), which also overrides the Astryx `--color-*` semantic variables in the same block. Astryx re-declares its palette on an inner `[data-astryx-theme]` provider element, so the override block targets both `:root` and that wrapper. StyleX cannot hold `light-dark()` (LightningCSS mangles it), so the palette lives in plain CSS; `tokens.stylex.ts` exposes only eight of them as `homeColors` (canvas, field, ink, muted, hairline, gridLine, signal, onSignal). The remaining stops are reached through the semantic `colors.*` tokens, which now resolve to the new stops because they point at the overridden Astryx variables.

### Primary

- **Burnt Amber Signal** (`light-dark(#b45309, #f2b33d)`): The only saturated color. Primary actions (Mulai Seduh, Astryx primary buttons, recipes FAB), selected chips, the active BottomNav pill, favourite hearts, section action links, text selection, and the focus outline. In dark mode it flips to a bright amber with near-black text on it.

### Neutral

- **Paper Canvas** (`light-dark(#fafaf7, #171512)`): Page background for every screen including the brew timer (focus tone now shares it); the graph grid is drawn on it.
- **Glass** (`light-dark(rgba(250,250,247,.76), rgba(23,21,18,.76))`, strong `.9`): Frosted surface for every component that would otherwise be transparent — recipe list panel, cards, chips, inputs, nav, action bars, timer cards/controls, toasts, and Astryx sheets/buttons/segmented/switch. `backdrop-filter: blur(12–24px) saturate(1.04)` softens the grid behind the component; hairlines still separate cells.
- **Field** (`light-dark(#ffffff, #211d18)`): The one step lighter than canvas; used by home method tiles on hover. App surfaces no longer use it — cells are separated by hairlines, not fill.
- **Ink** (`light-dark(#1c1b17, #f3efe4)`): Primary text and icons; also the inverted background per mode.
- **Muted Ink** (`light-dark(#5f594d, #aba190)`): Secondary text, labels, meta lines, empty-state copy.
- **Hairline** (`light-dark(rgba(28, 27, 23, 0.16), rgba(243, 239, 228, 0.18))`): All 1px rules, cell dividers, card borders.
- **Grid Line** (`light-dark(rgba(28, 27, 23, 0.07), rgba(243, 239, 228, 0.06))`): The faint 24px graph-paper lines.
- **Border Strong** (`light-dark(rgba(28, 27, 23, 0.32), rgba(243, 239, 228, 0.34))`): Hover borders and emphasized edges.
- **Surface Muted / Accent Muted** (`rgba(28, 27, 23, 0.05)` / `rgba(180, 83, 9, 0.12)` light): Soft fills behind muted backgrounds and brand-soft chips.

### Named Rules

**The One Signal Rule.** Amber marks action or selection and nothing else — primary buttons, selected chip, active nav pill, favourite, focus ring, selection. It is never decoration, status, or illustration fill. If a screen needs a second accent, it does not ship.

Un-overridden exceptions: Astryx warning/error/success stops still resolve to Butter values through `colors.warning`/`dangerSoft` etc., and the always-dark timer (focus) palette (`#261A13` canvas family in `tokens.stylex.ts`) is mode-independent by design.

## Typography

**Display Font:** Outfit (with `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` fallback)
**Body Font:** Outfit (same fallback stack)
**Label/Mono Font:** JetBrains Mono (`ui-monospace, monospace` fallback) for measured data only

**Character:** One geometric sans carries headings and body at tight tracking; sizes step at a 1.2-ish ratio from a 14px base. Mono never touches prose — it appears only where a number or duration is measured. App tokens map `fonts.display`/`fonts.ui` onto the Astryx family variables, which the Butter theme resolves to Outfit for both; the mono stack is a literal in the home route and RecipeCard.

### Hierarchy

- **Display** (semibold 600, 43px = `--font-size-4xl` token, line-height 1.05, tracking -0.03em): Hero recipe name on home only. This is the largest type in the system; nothing goes bigger.
- **Headline** (semibold 600, 34px = `--font-size-3xl`, 1.2, -0.02em): PageHeader page titles (Resep, Riwayat, Profil).
- **Title** (semibold 600, 27px = `--font-size-2xl`, 1.2, -0.02em): Home greeting; the 22px `--font-size-xl` step serves section titles and MetricCard values.
- **Body** (regular 400, 14px base; 18px large step for the home CTA, 1.5): All reading text. Interface copy is Bahasa Indonesia.
- **Label** (medium 500, 11px, tracking 0.08em, uppercase): Spec-cell labels (BIJI, DOSIS…) and method overlines; MetricCard labels use 0.02em tracking at the same size.
- **Mono** (11px caption / 14px semibold, tabular): Method-tile meta, recommendation durations, RecipeCard time — measured data only.

### Named Rules

**The Scale Carries Hierarchy Rule.** Emphasis comes from stepping up the type scale, never from adding color or weight. The hero name is the biggest thing on home because it is set at the display token — when two things compete, make one larger, not louder.
**The Measured Mono Rule.** JetBrains Mono and tabular figures belong to measured values (dose, volume, ratio, time, counts). Names, labels, and prose stay in Outfit.

## Layout

Mobile-first, one-handed, 430px maximum content width (`sizes.content`) centered in the viewport at every width — wide screens show the same phone frame, bordered with hairlines and a high shadow at ≥640px over a muted surround; content never stretches into columns. A fixed bottom nav (64px + safe-area inset) owns the bottom edge, and main content pads above it.

The signature field is a 24px graph-paper grid (1px `grid-line` gradients on canvas) carried by the app shell and screen surfaces in the default tone, so home, recipes, history, and profile share one continuous sheet. Home stacks: greeting/date header, hairline-outlined spec hero, then method cells and recommendation rows with 48px section gaps. Spec and method grids divide with a 1px hairline gap (`gap: 1px` over a hairline background) — the shared-hairline technique. The odd last method tile spans both columns. Spacing rides the Astryx 4px grid (2–48px steps in frontmatter); screen gutters are 20px. Every tap target is at least 44px.

**The Graph Field Rule.** The 24px grid is the page, not a decoration behind cards: every screen uses the same canvas (brew timer included), components sit on frosted glass (`--home-glass` / `--home-glass-strong` + backdrop blur) instead of transparency, and hairlines separate cells; field is only a hover step on home method tiles. The Screen surface drops the grid in focus (timer) tone.

Known residual: the app shell in focus tone recolors its background but does not remove the grid image, so the timer screen can still show faint grid lines under its dark canvas.

## Elevation & Depth

Flat by default. Depth is drawn with hairlines and tonal steps (canvas → surface-muted), never with drop shadows on cards, tiles, chips, or buttons. The app sets `--shadow-low: none` app-wide, which also flattens segmented-control chrome. Shadows survive only where elevation is functional: the bottom nav and sheets keep the medium shadow, and the recipes FAB plus the ≥640px desktop frame keep the high shadow.

### Shadow Vocabulary

- **None (low)** (`--shadow-low: none`): Every card, cell, chip, button, and input at rest and on hover.
- **Medium (Astryx `--shadow-med`, unchanged)**: Bottom navigation bar and bottom sheets.
- **High (Astryx `--shadow-high`, unchanged)**: Recipes FAB and the desktop content frame.

### Named Rules

**The Flat-By-Default Rule.** If a surface needs separation, draw a hairline. A shadow appears only when the element floats above the sheet to be grabbed — nav, sheet, FAB, frame — and never to make a card look like a card.

## Shapes

Squared and ruled. Every radius token the app controls — inner, element, container, page, chat — is pinned to 2px, so buttons, inputs, chips, cards, sheets' controls, and the FAB all share the same near-square corner. The exception is functional roundness: `--radius-full` is untouched for the BottomNav active pill, switch tracks, separator dots, and avatars. Borders are uniformly 1px hairline; the spec sheet, method grid, and metric strip are built from one hairline background showing through 1px gaps, giving shared rules instead of stacked borders. Bottom sheets keep the Astryx sheet silhouette (their top corners are not squared by the override layer).

**The Shared Hairline Rule.** Grids divide with one hairline showing through a 1px gap — spec cells, method tiles, and metric strips share rules instead of stacking borders.

## Components

### Buttons

- **Shape:** Squared (2px radius) on every Astryx variant via the app-layer override, plus the hand-built home CTA and FAB.
- **Primary:** Signal background, on-signal text. Home's "Mulai Seduh" is the canonical instance: full-width, 56px tall, 18px semibold, amber with the total brew time in tabular figures, and a bold arrow. Hover brightens 7% (`filter: brightness(1.07)`); active presses to `scale(0.99)`.
- **Ghost:** Signal text on transparent — used for the empty favourite heart, whose icon color is forced to signal by an app-layer selector because the library bakes its own literal there. Favourite-filled uses primary (signal bg, on-signal heart).
- **Secondary / Tertiary:** Ink text (no longer muted blue-grey).
- **FAB:** Recipes "Buat resep" — signal, squared, 52px tall, 20px inline padding, high shadow retained, active `scale(0.96)`.

### Chips

- **Style:** Squared (2px), 1px hairline border on the canvas background with muted text; 40px tall (32px small), medium weight.
- **State:** Selected is full signal with on-signal text; unselected hover strengthens the border. Brand tone (note tags on recipe cards) is accent-muted fill with signal text.

### Cards / Containers

- **Corner Style:** Squared (2px) — MetricCard, profile/history cards, and hero outline resolve through the pinned radius tokens. The recipe list is borderless rows, not boxes.
- **Background:** Frosted glass on canvas for every card and cell; the graph field blurs behind components instead of showing through sharply. No screen uses a lighter card fill.
- **Shadow Strategy:** None (see Elevation). No hover lift.
- **Border:** 1px hairline everywhere; hero is a bare hairline outline, profile/history cards are hairline outlines.
- **Internal Padding:** 16px cards, 12px spec cells, 16px method tiles.
- **RecipeCard specifics:** A condensed hairline row (~57px): plain ink method icon, single-line title, one muted meta line (method · dose · volume · ratio), mono duration at the right, and a 44px favourite target vertically centered at the far right. Description and note chips stay on the recipe detail page; the list keeps name, method, and measurements only. Rows share one top and bottom hairline with no gap.
- **MetricCard:** Already spoke spec-cell language — uppercase label over a large tabular display value in a hairline box.

### Inputs / Fields

- **Style:** Canvas background, hairline border, squared (2px) — Astryx text inputs are overridden at the public class hook, and the semantic surface tokens were remapped to canvas so library fills match.
- **Focus:** Global `:focus-visible` outline in signal (2px Astryx outline, 3px offset). No glow.
- **Error / Disabled:** Library-internal states are not overridden; disabled buttons lose the pointer cursor globally.

### Navigation

- **Style:** Fixed bottom bar, canvas background, hairline top border, medium shadow, 64px + safe-area. Four destinations: Home, Resep, Riwayat, Profil.
- **Default / Active:** Muted icon+label (11px medium); active gets the signal pill (44×28px, full radius — the one sanctioned pill) with on-signal icon and semibold label. Page headers are display-face titles with eyebrow and subtitle merged into a single muted tabular meta line beneath — no kicker above the title.

### Spec Sheet Hero (signature)

The home hero: hairline rectangle on the graph field holding the recipe name at display size, method as muted meta, then a 3-column × 2-row grid of spec cells (BIJI — shows "—" when bean and origin are both empty, a frozen homepage decision — DOSIS, AIR, RASIO, SUHU, GILING) divided by shared hairlines, last-brew rating/date when the hero is the last brew, the amber Mulai Seduh CTA, and quiet underlined text links. Below it, method tiles are diagram cells (plain ink icon, name, 2-line muted description, mono meta; "Belum ada resep" in muted mono when a method has no recipes) and recommendations are hairline rows with mono durations and ghost/primary favourite hearts.

### Switches & Segmented Controls

Astryx segmented controls are forced square (2px, shadow none) at container and item hooks. Switches keep their pill track shape — it is functional — but the checked track takes the signal color. Known residual: library internals that bypass tokens (literal Butter hexes baked into Astryx component styles) are only covered where the app-layer overrides reach; new Astryx components may leak Butter blue until a hook override exists.

Motion is restrained state feedback only: 125ms (`duration.fast`) and 165ms (`duration.base`) transitions on color/transform/filter, with the component-standard easing `cubic-bezier(0.2, 0, 0, 1)` hardcoded in several controls and the token easing `cubic-bezier(0.24, 1, 0.4, 1)` available. No entrance choreography ships in v2. `prefers-reduced-motion` kills all animation and transitions globally.

## Do's and Don'ts

### Do:

- **Do** set the palette in plain CSS `light-dark()` pairs and map Astryx semantic variables onto them — one source of truth in `global.css`, consumed by StyleX tokens.
- **Do** separate cells with the shared-hairline technique (hairline background, 1px gap, canvas cell fill).
- **Do** reserve amber for primary action, selection, and focus; use ink, muted ink, and hairlines for everything else.
- **Do** carry hierarchy with the type scale (display token maximum) and keep mono/tabular figures on measured values only.
- **Do** keep every corner at 2px and every touch target at 44px or larger.
- **Do** document new Astryx components against the override hooks (`.astryx-button[data-variant]`, text input, segmented, switch) before they ship with Butter literals.

### Don't:

- **Don't** add a second accent color, status hues for decoration, or a shadowed card style — `--shadow-low` is `none` by decision.
- **Don't** draw section backgrounds over the graph field or introduce card stacks with paired borders.
- **Don't** set prose, names, or labels in mono or round the pill/circle affordances that are functional (nav pill, switch track, dots).
- **Don't** rely on Astryx tokens alone for color: warning/success/error stops are still Butter values until deliberately mapped.
- **Don't** assume the focus-tone shell drops the graph grid — it is recorded as a residual.
