import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  disabled?: boolean;
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "stretch",
    gap: space.xs,
    width: "100%",
    padding: space.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  option: {
    flex: 1,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    minWidth: 0,
    height: "44px",
    paddingInline: space.sm,
    borderRadius: radius.sm,
    color: colors.textSecondary,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, color, box-shadow",
    transitionDuration: duration.fast,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    ":hover": {
      color: colors.textPrimary,
    },
  },
  active: {
    backgroundColor: colors.accent,
    color: colors.onAccent,
    boxShadow: shadows.xs,
    ":hover": {
      color: colors.onAccent,
    },
  },
  icon: {
    display: "inline-flex",
    flexShrink: 0,
  },
  disabled: {
    opacity: 0.45,
    cursor: "not-allowed",
  },
});

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  disabled = false,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      {...stylex.props(styles.root, disabled && styles.disabled)}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            {...stylex.props(styles.option, active && styles.active)}
          >
            {option.icon ? (
              <span {...stylex.props(styles.icon)} aria-hidden="true">
                {option.icon}
              </span>
            ) : null}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
