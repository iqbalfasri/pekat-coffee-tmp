export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const SLUG_PATTER = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const OTP_LENGTH = 6;
export const RESEND_SECONDS = 30;

/** Pixel sizes for Phosphor and method icons, so call sites never pass raw numbers. */
export const ICON_SIZE = {
  micro: 12,
  tiny: 13,
  xs: 14,
  xsPlus: 15,
  sm: 16,
  smPlus: 17,
  md: 18,
  mdPlus: 19,
  lg: 20,
  lgPlus: 21,
  xl: 22,
  xlPlus: 24,
  "2xl": 26,
  "3xl": 28,
  "4xl": 34,
  "5xl": 38,
} as const;
