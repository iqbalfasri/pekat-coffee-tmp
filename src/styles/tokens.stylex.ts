import * as stylex from "@stylexjs/stylex";

/**
 * Pekat Coffee design tokens.
 *
 * Semantic colors only. Brand = identity, accent = primary action/progress,
 * warning = caution. Components must never hard-code palette values.
 */
export const colors = stylex.defineVars({
  canvas: "#F6F4EC",
  canvasMuted: "#EEECE0",
  surface: "#FFFCF6",
  surfaceRaised: "#FFFFFF",
  surfaceMuted: "#F0EEE2",
  textPrimary: "#2B2A20",
  textSecondary: "#655E4E",
  textMuted: "#6B6455",
  textInverse: "#FFFDF7",
  border: "#E1DBCB",
  borderStrong: "#A68A64",
  brand: "#582F0E",
  brandHover: "#7F4F24",
  brandSoft: "#E8EAD9",
  onBrand: "#F8F5EC",
  accent: "#936639",
  accentHover: "#7F4F24",
  accentSoft: "#EFE3D6",
  onAccent: "#FFFFFF",
  secondary: "#656D4A",
  warning: "#8F6400",
  warningSoft: "#FBEDD3",
  danger: "#B6423A",
  dangerSoft: "#FAE8E5",
  focusRing: "#656D4A",
  overlay: "rgba(35, 32, 24, 0.5)",
  focusCanvas: "#1F241C",
  focusSurface: "#2A2D24",
  focusSurfaceRaised: "#333D29",
  focusText: "#F6F4EC",
  focusTextMuted: "#B6AD90",
  focusBorder: "#414833",
  focusTrack: "#252A20",
  focusAccent: "#C2C5AA",
  focusAccentHover: "#D9D8C8",
  focusOnAccent: "#333D29",
  focusWarning: "#F1C15C",
  focusDanger: "#E58A80",
});

export const fonts = stylex.defineVars({
  ui: "'Inter Variable', Inter, ui-sans-serif, system-ui, -apple-system, sans-serif",
  display: "'Space Grotesk Variable', 'Space Grotesk', Inter, ui-sans-serif, system-ui, sans-serif",
});

export const fontSizes = stylex.defineVars({
  caption: "11px",
  label: "12px",
  bodySm: "13px",
  body: "15px",
  bodyLg: "17px",
  input: "16px",
  titleSm: "20px",
  title: "24px",
  heading: "30px",
  displaySm: "40px",
  display: "56px",
  displayLg: "72px",
  timer: "80px",
});

export const fontWeights = stylex.defineVars({
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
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
  none: "0px",
  xxs: "2px",
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  "2xl": "24px",
  "3xl": "32px",
  "4xl": "40px",
  "5xl": "48px",
  "6xl": "64px",
  "7xl": "80px",
});

export const radius = stylex.defineVars({
  sm: "12px",
  md: "14px",
  lg: "16px",
  xl: "20px",
  full: "9999px",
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
  xs: "0 1px 2px rgba(43, 42, 32, 0.06)",
  sm: "0 4px 12px rgba(43, 42, 32, 0.07)",
  md: "0 12px 32px rgba(43, 42, 32, 0.1)",
  lg: "0 24px 48px rgba(43, 42, 32, 0.15)",
  accent: "0 8px 24px rgba(88, 47, 14, 0.22)",
});

export const zIndex = stylex.defineVars({
  base: "0",
  sticky: "20",
  nav: "30",
  overlay: "40",
  sheet: "50",
  toast: "60",
});

export const duration = stylex.defineVars({
  instant: {
    default: "80ms",
    "@media (prefers-reduced-motion: reduce)": "0ms",
  },
  fast: {
    default: "120ms",
    "@media (prefers-reduced-motion: reduce)": "0ms",
  },
  base: {
    default: "180ms",
    "@media (prefers-reduced-motion: reduce)": "0ms",
  },
  slow: {
    default: "280ms",
    "@media (prefers-reduced-motion: reduce)": "0ms",
  },
  progress: {
    default: "900ms",
    "@media (prefers-reduced-motion: reduce)": "0ms",
  },
});

export const easing = stylex.defineVars({
  standard: "cubic-bezier(0.2, 0, 0, 1)",
  emphasized: "cubic-bezier(0.3, 0, 0, 1)",
  linear: "linear",
});

export const MEDIA = {
  sm: "@media (min-width: 640px)",
  md: "@media (min-width: 768px)",
  lg: "@media (min-width: 1024px)",
  motion: "@media (prefers-reduced-motion: reduce)",
} as const;
