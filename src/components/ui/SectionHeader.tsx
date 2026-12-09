import { CaretRightIcon as CaretRight } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { ICON_SIZE } from "#/lib/constant";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  space,
} from "#/styles/tokens.stylex";

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: space.md,
    marginBottom: space.md,
  },
  titleWrap: {
    display: "flex",
    flexDirection: "column",
    gap: space.xxs,
    minWidth: 0,
  },
  title: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: letterSpacings.heading,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  action: {
    display: "inline-flex",
    alignItems: "center",
    gap: "2px",
    flexShrink: 0,
    minHeight: "32px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.brand,
  },
});

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
  action?: ReactNode;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionTo,
  action,
}: SectionHeaderProps) {
  return (
    <div {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.titleWrap)}>
        <h2 {...stylex.props(styles.title)}>{title}</h2>
        {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
      </div>
      {action}
      {!action && actionLabel && actionTo ? (
        <Link to={actionTo} {...stylex.props(styles.action)}>
          {actionLabel}
          <CaretRight size={ICON_SIZE.xsPlus} weight="bold" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
