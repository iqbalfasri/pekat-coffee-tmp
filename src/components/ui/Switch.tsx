import * as stylex from "@stylexjs/stylex";
import { useId } from "react";

import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  space,
} from "#/styles/tokens.stylex";

interface SwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

const styles = stylex.create({
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.lg,
    minHeight: "56px",
  },
  copy: {
    display: "flex",
    flexDirection: "column",
    gap: space.xxs,
    minWidth: 0,
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.body,
    color: colors.textPrimary,
  },
  description: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  switch: {
    position: "relative",
    flexShrink: 0,
    width: "52px",
    height: "32px",
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    transitionProperty: "background-color, border-color",
    transitionDuration: duration.base,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    cursor: "pointer",
  },
  checked: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  knob: {
    position: "absolute",
    top: "3px",
    left: "3px",
    width: "24px",
    height: "24px",
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    boxShadow: "0 2px 6px rgba(43, 42, 32, 0.22)",
    transitionProperty: "transform",
    transitionDuration: duration.base,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
  },
  knobChecked: {
    transform: "translateX(20px)",
  },
  disabled: {
    opacity: 0.45,
    cursor: "not-allowed",
  },
});

export function Switch({ label, description, checked, onChange, disabled = false }: SwitchProps) {
  const id = useId();

  return (
    <div {...stylex.props(styles.row, disabled && styles.disabled)}>
      <span {...stylex.props(styles.copy)}>
        <span id={id} {...stylex.props(styles.label)}>
          {label}
        </span>
        {description ? <span {...stylex.props(styles.description)}>{description}</span> : null}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={id}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        {...stylex.props(styles.switch, checked && styles.checked)}
      >
        <span {...stylex.props(styles.knob, checked && styles.knobChecked)} aria-hidden="true" />
      </button>
    </div>
  );
}
