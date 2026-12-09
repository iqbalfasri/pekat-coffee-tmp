import { CheckIcon as Check } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";

import { ICON_SIZE } from "#/lib/constant";
import { formatDurationCompact, formatVolume } from "#/lib/format";
import type { BrewStep } from "#/lib/types";
import type { UnitPreference } from "#/lib/types";
import { colors, fonts, fontSizes, fontWeights, radius, space } from "#/styles/tokens.stylex";

interface StepTimelineProps {
  steps: BrewStep[];
  unit: UnitPreference;
  activeIndex?: number;
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
  },
  step: {
    display: "flex",
    gap: space.md,
    minHeight: "80px",
  },
  rail: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    flexShrink: 0,
    width: "28px",
  },
  dot: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: "28px",
    height: "28px",
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
    fontFamily: fonts.display,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.bold,
    lineHeight: 1,
  },
  dotActive: {
    backgroundColor: colors.accent,
    color: colors.onAccent,
  },
  dotDone: {
    backgroundColor: colors.brand,
    color: colors.onBrand,
  },
  line: {
    flex: 1,
    width: "1px",
    marginBlock: "4px",
    backgroundColor: colors.border,
  },
  content: {
    flex: 1,
    minWidth: 0,
    paddingBottom: space.lg,
  },
  header: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space.sm,
    marginBottom: "3px",
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  duration: {
    flexShrink: 0,
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
    fontVariantNumeric: "tabular-nums",
  },
  instruction: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: 1.5,
    color: colors.textSecondary,
  },
  target: {
    display: "inline-flex",
    marginTop: space.sm,
    paddingBlock: "4px",
    paddingInline: space.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
});

export function StepTimeline({ steps, unit, activeIndex }: StepTimelineProps) {
  return (
    <ol {...stylex.props(styles.root)}>
      {steps.map((step, index) => {
        const isActive = activeIndex === index;
        const isDone = activeIndex !== undefined && index < activeIndex;
        const isLast = index === steps.length - 1;

        return (
          <li key={step.id} {...stylex.props(styles.step)}>
            <div {...stylex.props(styles.rail)}>
              <span
                {...stylex.props(
                  styles.dot,
                  isActive && styles.dotActive,
                  isDone && styles.dotDone,
                )}
              >
                {isDone ? (
                  <Check size={ICON_SIZE.xs} weight="bold" aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              {!isLast ? <span {...stylex.props(styles.line)} /> : null}
            </div>
            <div {...stylex.props(styles.content)}>
              <div {...stylex.props(styles.header)}>
                <span {...stylex.props(styles.label)}>{step.label}</span>
                <span {...stylex.props(styles.duration)}>
                  {formatDurationCompact(step.durationSec)}
                </span>
              </div>
              <p {...stylex.props(styles.instruction)}>{step.instruction}</p>
              {step.targetWaterMl !== undefined ? (
                <span {...stylex.props(styles.target)}>
                  Target {formatVolume(step.targetWaterMl, unit)}
                </span>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
