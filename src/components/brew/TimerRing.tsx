import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { glass } from "#/styles/glass.stylex";
import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radius,
  space,
} from "#/styles/tokens.stylex";

interface TimerRingProps {
  progress: number;
  timeLabel: string;
  stepLabel?: string;
  isLong?: boolean;
  children?: ReactNode;
}

const RADIUS = 136;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const styles = stylex.create({
  root: {
    position: "relative",
    width: "min(76vw, 288px)",
    aspectRatio: "1",
    flexShrink: 0,
    marginInline: "auto",
  },
  svg: {
    width: "100%",
    height: "100%",
    overflow: "visible",
  },
  track: {
    fill: "none",
    stroke: colors.focusTrack,
    strokeWidth: 8,
  },
  progress: {
    fill: "none",
    stroke: colors.focusAccent,
    strokeWidth: 8,
    strokeLinecap: "round",
    filter: "drop-shadow(0 0 10px rgba(253, 238, 140, 0.32))",
    transitionProperty: "stroke-dashoffset",
    transitionDuration: duration.progress,
    transitionTimingFunction: "linear",
  },
  center: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    paddingInline: space.lg,
  },
  overline: {
    marginBottom: space.xs,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.focusTextMuted,
  },
  time: {
    fontFamily: fonts.display,
    fontSize: "64px",
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.none,
    letterSpacing: "-0.04em",
    color: colors.focusText,
    fontVariantNumeric: "tabular-nums",
    "@media (min-width: 400px)": {
      fontSize: fontSizes.displayLg,
    },
  },
  timeLong: {
    fontSize: "46px",
    "@media (min-width: 400px)": {
      fontSize: "54px",
    },
  },
  step: {
    display: "inline-flex",
    marginTop: space.md,
    paddingBlock: "5px",
    paddingInline: space.sm,
    borderRadius: radius.full,
    backgroundColor: colors.focusSurface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.focusTextMuted,
  },
});

export function TimerRing({
  progress,
  timeLabel,
  stepLabel,
  isLong = false,
  children,
}: TimerRingProps) {
  const clamped = Math.min(Math.max(progress, 0), 1);
  const offset = CIRCUMFERENCE * (1 - clamped);

  return (
    <div {...stylex.props(styles.root)} role="timer" aria-label={`Sisa waktu ${timeLabel}`}>
      <svg viewBox="0 0 300 300" {...stylex.props(styles.svg)} aria-hidden="true">
        <circle cx="150" cy="150" r={RADIUS} {...stylex.props(styles.track)} />
        <circle
          cx="150"
          cy="150"
          r={RADIUS}
          transform="rotate(-90 150 150)"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          {...stylex.props(styles.progress)}
        />
      </svg>
      <div {...stylex.props(styles.center)}>
        {children ?? (
          <>
            <span {...stylex.props(styles.overline)}>Sisa waktu</span>
            <span {...stylex.props(styles.time, isLong && styles.timeLong)}>{timeLabel}</span>
            {stepLabel ? (
              <span {...stylex.props(styles.step, glass.control)}>{stepLabel}</span>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
