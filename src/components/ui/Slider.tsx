import * as stylex from "@stylexjs/stylex";

import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

interface SliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  valueLabel?: string;
  disabled?: boolean;
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
  },
  labelRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.textPrimary,
  },
  value: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.brand,
    fontVariantNumeric: "tabular-nums",
  },
  trackWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    height: "32px",
  },
  track: {
    position: "absolute",
    left: 0,
    right: 0,
    height: "6px",
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: radius.full,
    backgroundColor: colors.accent,
  },
  range: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    height: "32px",
    margin: 0,
    appearance: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    outline: "none",
    "::-webkit-slider-runnable-track": {
      height: "6px",
      backgroundColor: "transparent",
    },
    "::-webkit-slider-thumb": {
      appearance: "none",
      width: "24px",
      height: "24px",
      marginTop: "-9px",
      borderRadius: radius.full,
      backgroundColor: colors.surface,
      borderWidth: "3px",
      borderStyle: "solid",
      borderColor: colors.brand,
      boxShadow: shadows.sm,
    },
    "::-moz-range-track": {
      height: "6px",
      backgroundColor: "transparent",
    },
    "::-moz-range-thumb": {
      width: "20px",
      height: "20px",
      borderRadius: radius.full,
      backgroundColor: colors.surface,
      borderWidth: "3px",
      borderStyle: "solid",
      borderColor: colors.brand,
      boxShadow: shadows.sm,
    },
  },
  disabled: {
    opacity: 0.45,
    cursor: "not-allowed",
  },
});

export function Slider({
  label,
  value,
  onChange,
  min = 1,
  max = 5,
  step = 1,
  valueLabel,
  disabled = false,
}: SliderProps) {
  const percent = ((value - min) / Math.max(1, max - min)) * 100;

  return (
    <div {...stylex.props(styles.root, disabled && styles.disabled)}>
      <div {...stylex.props(styles.labelRow)}>
        <span {...stylex.props(styles.label)}>{label}</span>
        <span {...stylex.props(styles.value)}>{valueLabel ?? `${value}/${max}`}</span>
      </div>
      <div {...stylex.props(styles.trackWrap)}>
        <div {...stylex.props(styles.track)}>
          <div style={{ width: `${percent}%` }} {...stylex.props(styles.fill)} />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-label={label}
          aria-valuetext={valueLabel ?? `${value} dari ${max}`}
          onChange={(event) => onChange(Number(event.target.value))}
          {...stylex.props(styles.range)}
        />
      </div>
    </div>
  );
}
