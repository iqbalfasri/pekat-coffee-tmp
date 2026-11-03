import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  space,
} from "#/styles/tokens.stylex";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    paddingBlock: space["4xl"],
    paddingInline: space.xl,
  },
  icon: {
    display: "grid",
    placeItems: "center",
    width: "64px",
    height: "64px",
    marginBottom: space.lg,
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  title: {
    marginBottom: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  description: {
    maxWidth: "280px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  action: {
    marginTop: space.xl,
  },
});

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.icon)} aria-hidden="true">
        {icon}
      </span>
      <h3 {...stylex.props(styles.title)}>{title}</h3>
      <p {...stylex.props(styles.description)}>{description}</p>
      {action ? <div {...stylex.props(styles.action)}>{action}</div> : null}
    </div>
  );
}
