/**
 * Pekat Coffee tokens.
 *
 * Every design value comes from the Astryx `butter` theme; the semantic names
 * below are the app's vocabulary. App-specific values (focus-mode palette,
 * layout sizes, motion loop) stay local.
 */
import * as stylex from "@stylexjs/stylex";

export const colors = stylex.defineVars({
  canvas: "var(--color-background-body)",
  canvasMuted: "var(--color-background-muted)",
  surface: "var(--color-background-surface)",
  surfaceRaised: "var(--color-background-card)",
  surfaceMuted: "var(--color-background-muted)",
  glass: "var(--home-glass)",
  glassStrong: "var(--home-glass-strong)",
  textPrimary: "var(--color-text-primary)",
  textSecondary: "var(--color-text-secondary)",
  textMuted: "var(--color-text-secondary)",
  textInverse: "var(--color-on-dark)",
  border: "var(--color-border)",
  borderStrong: "var(--color-border-emphasized)",
  brand: "var(--color-accent)",
  brandHover: "var(--color-accent)",
  brandSoft: "var(--color-accent-muted)",
  onBrand: "var(--color-on-accent)",
  accent: "var(--color-accent)",
  accentHover: "var(--color-accent)",
  accentSoft: "var(--color-accent-muted)",
  onAccent: "var(--color-on-accent)",
  secondary: "var(--color-text-accent)",
  warning: "var(--color-warning)",
  warningSoft: "var(--color-warning-muted)",
  danger: "var(--color-error)",
  dangerSoft: "var(--color-error-muted)",
  focusRing: "var(--focus-outline-color)",
  overlay: "var(--color-overlay)",
  // Focus mode now shares the app canvas; glass surfaces keep the timer legible.
  focusCanvas: "var(--home-canvas)",
  focusSurface: "var(--home-glass)",
  focusSurfaceRaised: "var(--home-glass-strong)",
  focusText: "var(--home-ink)",
  focusTextMuted: "var(--home-muted)",
  focusBorder: "var(--home-hairline)",
  focusTrack: "var(--home-hairline)",
  focusAccent: "var(--home-signal)",
  focusAccentHover: "var(--home-signal-hover)",
  focusOnAccent: "var(--home-on-signal)",
  focusWarning: "var(--home-signal)",
  focusDanger: "var(--color-error)",
});

export const fonts = stylex.defineVars({
  ui: "var(--font-family-body)",
  display: "var(--font-family-heading)",
});

export const fontSizes = stylex.defineVars({
  caption: "var(--font-size-sm)",
  label: "var(--font-size-sm)",
  bodySm: "var(--font-size-base)",
  body: "var(--font-size-base)",
  bodyLg: "var(--font-size-lg)",
  input: "16px",
  titleSm: "var(--font-size-xl)",
  title: "var(--font-size-2xl)",
  heading: "var(--font-size-3xl)",
  displaySm: "var(--font-size-4xl)",
  display: "var(--font-size-5xl)",
  displayLg: "72px",
  timer: "80px",
});

export const fontWeights = stylex.defineVars({
  regular: "var(--font-weight-normal)",
  medium: "var(--font-weight-medium)",
  semibold: "var(--font-weight-semibold)",
  bold: "var(--font-weight-bold)",
});

export const lineHeights = stylex.defineVars({
  none: "1",
  tight: "1.05",
  heading: "1.2",
  snug: "1.35",
  body: "1.5",
  relaxed: "1.6",
});

export const letterSpacings = stylex.defineVars({
  display: "-0.03em",
  heading: "-0.02em",
  normal: "0",
  label: "0.02em",
  overline: "0.08em",
});

export const space = stylex.defineVars({
  none: "var(--spacing-0)",
  xxs: "var(--spacing-0-5)",
  xs: "var(--spacing-1)",
  sm: "var(--spacing-2)",
  md: "var(--spacing-3)",
  lg: "var(--spacing-4)",
  xl: "var(--spacing-5)",
  "2xl": "var(--spacing-6)",
  "3xl": "var(--spacing-8)",
  "4xl": "var(--spacing-10)",
  "5xl": "var(--spacing-12)",
  "6xl": "64px",
  "7xl": "80px",
});

export const radius = stylex.defineVars({
  sm: "var(--radius-inner)",
  md: "var(--radius-element)",
  lg: "var(--radius-container)",
  xl: "var(--radius-page)",
  full: "var(--radius-full)",
});

export const sizes = stylex.defineVars({
  touch: "44px",
  control: "48px",
  input: "52px",
  button: "52px",
  buttonSm: "40px",
  buttonLg: "56px",
  nav: "64px",
  avatar: "40px",
  avatarLg: "56px",
  iconSm: "18px",
  icon: "20px",
  iconLg: "24px",
  ringSm: "248px",
  ring: "288px",
  ringLg: "320px",
  content: "430px",
  sheet: "560px",
  toast: "360px",
});

export const shadows = stylex.defineVars({
  none: "none",
  xs: "var(--shadow-low)",
  sm: "var(--shadow-low)",
  md: "var(--shadow-med)",
  lg: "var(--shadow-high)",
  accent: "var(--shadow-med)",
});

export const zIndex = stylex.defineVars({
  base: "0",
  sticky: "20",
  nav: "30",
  overlay: "40",
  sheet: "50",
  toast: "10000",
});

/**
 * Home-only palette for the Diagram Alur Seduh world (src/routes/index.tsx).
 * `light-dark()` follows the same app color-scheme as the Astryx theme vars.
 */
export const homeColors = stylex.defineVars({
  canvas: "var(--home-canvas)",
  field: "var(--home-field)",
  ink: "var(--home-ink)",
  muted: "var(--home-muted)",
  hairline: "var(--home-hairline)",
  gridLine: "var(--home-grid-line)",
  signal: "var(--home-signal)",
  onSignal: "var(--home-on-signal)",
});

export const duration = stylex.defineVars({
  instant: "var(--duration-fast-min)",
  fast: "var(--duration-fast)",
  base: "var(--duration-fast-max)",
  slow: "var(--duration-medium)",
  progress: "900ms",
});

export const easing = stylex.defineVars({
  standard: "var(--ease-standard)",
  emphasized: "var(--ease-entrance)",
  linear: "linear",
});
