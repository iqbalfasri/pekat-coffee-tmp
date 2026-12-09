import { IconButton } from "@astryxdesign/core/IconButton";
import { ArrowLeftIcon as ArrowLeft } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { ICON_SIZE } from "#/lib/constant";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  space,
  zIndex,
} from "#/styles/tokens.stylex";

const styles = stylex.create({
  topBar: {
    position: "sticky",
    top: 0,
    zIndex: zIndex.sticky,
    display: "flex",
    alignItems: "center",
    gap: space.md,
    paddingInline: space.xl,
    paddingTop: "max(12px, env(safe-area-inset-top))",
    paddingBottom: space.md,
    backgroundColor: colors.canvas,
  },
  title: {
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    textAlign: "center",
  },
  spacer: {
    width: "44px",
    height: "44px",
    flexShrink: 0,
  },
  header: {
    paddingInline: space.xl,
    paddingTop: "max(20px, env(safe-area-inset-top))",
    paddingBottom: space.lg,
  },
  headerRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: space.lg,
  },
  headerCopy: {
    display: "flex",
    flexDirection: "column",
    gap: space.xs,
    minWidth: 0,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: fontSizes.heading,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: letterSpacings.heading,
    color: colors.textPrimary,
  },
  metaLine: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
    fontVariantNumeric: "tabular-nums",
  },
  action: {
    flexShrink: 0,
  },
});

interface BackHeaderProps {
  backTo?: string;
  onBack?: () => void;
  title?: string;
  action?: ReactNode;
}

export function BackHeader({ backTo = "/", onBack, title, action }: BackHeaderProps) {
  const navigate = useNavigate();

  return (
    <header {...stylex.props(styles.topBar, glass.strong)}>
      <IconButton
        label="Kembali"
        variant="secondary"
        icon={<ArrowLeft size={ICON_SIZE.lg} />}
        onClick={() => {
          if (onBack) {
            onBack();
            return;
          }
          navigate({ to: backTo as never });
        }}
      />
      {title ? <h1 {...stylex.props(styles.title)}>{title}</h1> : <span style={{ flex: 1 }} />}
      {action ?? <span {...stylex.props(styles.spacer)} />}
    </header>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  action?: ReactNode;
}

export function PageHeader({ title, subtitle, eyebrow, action }: PageHeaderProps) {
  return (
    <header {...stylex.props(styles.header)}>
      <div {...stylex.props(styles.headerRow)}>
        <div {...stylex.props(styles.headerCopy)}>
          <h1 {...stylex.props(styles.heading)}>{title}</h1>
          {eyebrow || subtitle ? (
            <p {...stylex.props(styles.metaLine)}>
              {[eyebrow, subtitle].filter(Boolean).join(" · ")}
            </p>
          ) : null}
        </div>
        {action ? <div {...stylex.props(styles.action)}>{action}</div> : null}
      </div>
    </header>
  );
}
