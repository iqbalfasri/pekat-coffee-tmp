import { MinusIcon as Minus, PlusIcon as Plus } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useId, useState } from "react";

import { ICON_SIZE } from "#/lib/constant";
import { clamp } from "#/lib/format";
import { glass } from "#/styles/glass.stylex";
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

interface NumberFieldProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  hint?: string;
  ariaLabel?: string;
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    width: "100%",
  },
  labelRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  valueHint: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  field: {
    display: "flex",
    alignItems: "center",
    height: "68px",
    padding: space.xs,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.md,
    boxShadow: shadows.xs,
    transitionProperty: "border-color, box-shadow",
    transitionDuration: duration.fast,
    ":focus-within": {
      borderColor: colors.brand,
      boxShadow: `0 0 0 3px ${colors.brandSoft}`,
    },
  },
  stepper: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: "52px",
    height: "56px",
    borderRadius: radius.sm,
    color: colors.textSecondary,
    backgroundColor: colors.surfaceMuted,
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    ":hover": {
      backgroundColor: colors.brandSoft,
      color: colors.brand,
    },
    ":active": {
      transform: "scale(0.94)",
    },
    ":disabled": {
      opacity: 0.35,
      cursor: "not-allowed",
    },
  },
  inputWrap: {
    flex: 1,
    display: "flex",
    alignItems: "baseline",
    justifyContent: "center",
    gap: space.xs,
    minWidth: 0,
  },
  input: {
    width: "100%",
    maxWidth: "112px",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    outline: "none",
    backgroundColor: "transparent",
    color: colors.textPrimary,
    fontFamily: fonts.display,
    fontSize: fontSizes.title,
    fontWeight: fontWeights.semibold,
    lineHeight: 1,
    textAlign: "center",
    fontVariantNumeric: "tabular-nums",
  },
  suffix: {
    fontFamily: fonts.display,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  hint: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
});

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  suffix,
  hint,
  ariaLabel,
}: NumberFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const [lastValue, setLastValue] = useState(value);

  if (lastValue !== value) {
    setLastValue(value);
    setDraft(String(value));
  }

  const commit = (next: number) => {
    onChange(clamp(next, min, max));
  };

  const changeBy = (delta: number) => {
    commit(value + delta);
  };

  return (
    <div {...stylex.props(styles.root)}>
      {label || hint ? (
        <div {...stylex.props(styles.labelRow)}>
          {label ? (
            <label {...stylex.props(styles.label)} htmlFor={id}>
              {label}
            </label>
          ) : null}
          {hint ? <span {...stylex.props(styles.valueHint)}>{hint}</span> : null}
        </div>
      ) : null}
      <div {...stylex.props(styles.field, glass.control)}>
        <button
          type="button"
          aria-label="Kurangi"
          onClick={() => changeBy(-step)}
          disabled={value <= min}
          {...stylex.props(styles.stepper)}
        >
          <Minus size={ICON_SIZE.md} weight="bold" />
        </button>
        <div {...stylex.props(styles.inputWrap)}>
          <input
            id={id}
            aria-label={ariaLabel ?? label ?? "Nilai"}
            inputMode="decimal"
            value={draft}
            onChange={(event) => {
              const nextDraft = event.target.value;
              setDraft(nextDraft);
              const parsed = Number(nextDraft);
              if (
                nextDraft.trim() !== "" &&
                Number.isFinite(parsed) &&
                parsed >= min &&
                parsed <= max
              ) {
                onChange(parsed);
              }
            }}
            onBlur={() => {
              const parsed = Number(draft);
              const next = Number.isFinite(parsed) ? clamp(parsed, min, max) : min;
              onChange(next);
              setDraft(String(next));
            }}
            {...stylex.props(styles.input)}
          />
          {suffix ? <span {...stylex.props(styles.suffix)}>{suffix}</span> : null}
        </div>
        <button
          type="button"
          aria-label="Tambah"
          onClick={() => changeBy(step)}
          disabled={value >= max}
          {...stylex.props(styles.stepper)}
        >
          <Plus size={ICON_SIZE.md} weight="bold" />
        </button>
      </div>
    </div>
  );
}
