import * as stylex from "@stylexjs/stylex";

import { colors, fonts, fontSizes, fontWeights, lineHeights, radius } from "#/styles/tokens.stylex";

const styles = stylex.create({
  root: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: "40px",
    height: "40px",
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.none,
    letterSpacing: "0.02em",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
  },
  large: {
    width: "56px",
    height: "56px",
    fontSize: fontSizes.bodyLg,
  },
});

export function Avatar({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <span
      {...stylex.props(styles.root, size === "lg" && styles.large)}
      aria-label={name}
      title={name}
    >
      {initials}
    </span>
  );
}
