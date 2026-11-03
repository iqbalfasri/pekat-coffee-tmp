import * as stylex from "@stylexjs/stylex";

import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  radius,
} from "#/styles/tokens.stylex";

const styles = stylex.create({
  mark: {
    display: "grid",
    placeItems: "center",
    width: "40px",
    height: "40px",
    flexShrink: 0,
    borderRadius: radius.sm,
    backgroundColor: colors.brand,
    color: colors.onBrand,
    boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.08)",
  },
  wordmark: {
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.heading,
    color: colors.textPrimary,
    lineHeight: 1,
  },
  accent: {
    color: colors.secondary,
  },
  lockup: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
  },
});

export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <span
      {...stylex.props(styles.mark)}
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.28) }}
      aria-hidden="true"
    >
      <svg
        width={size * 0.56}
        height={size * 0.56}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 3h6" />
        <path d="M10 3v5l-4 7a2.5 2.5 0 0 0 2.2 3.5h7.6A2.5 2.5 0 0 0 18 15l-4-7V3" />
        <path d="M8 14h8" />
        <circle cx="12" cy="17" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

export function BrandLockup() {
  return (
    <span {...stylex.props(styles.lockup)}>
      <BrandMark size={34} />
      <span {...stylex.props(styles.wordmark)}>
        Pekat<span {...stylex.props(styles.accent)}> Coffee</span>
      </span>
    </span>
  );
}
