import { ArrowLeftIcon as ArrowLeft } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { IconButton } from "#/components/ui/IconButton";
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
  eyebrow: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.brand,
  },
  heading: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.heading,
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
    <header {...stylex.props(styles.topBar)}>
      <IconButton
        label="Kembali"
        variant="surface"
        icon={<ArrowLeft size={20} />}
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
          {eyebrow ? <span {...stylex.props(styles.eyebrow)}>{eyebrow}</span> : null}
          <h1 {...stylex.props(styles.heading)}>{title}</h1>
          {subtitle ? <p {...stylex.props(styles.subtitle)}>{subtitle}</p> : null}
        </div>
        {action ? <div {...stylex.props(styles.action)}>{action}</div> : null}
      </div>
    </header>
  );
}
