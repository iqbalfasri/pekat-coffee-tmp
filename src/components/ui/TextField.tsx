import * as stylex from "@stylexjs/stylex";
import { useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  shadows,
  sizes,
  space,
} from "#/styles/tokens.stylex";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leadingIcon?: ReactNode;
  trailing?: ReactNode;
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    width: "100%",
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.body,
    color: colors.textSecondary,
  },
  field: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    minHeight: sizes.input,
    paddingInline: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.md,
    boxShadow: shadows.xs,
    transitionProperty: "border-color, box-shadow",
    transitionDuration: "120ms",
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    ":focus-within": {
      borderColor: colors.brand,
      boxShadow: `0 0 0 3px ${colors.brandSoft}`,
    },
  },
  fieldError: {
    borderColor: colors.danger,
    ":focus-within": {
      borderColor: colors.danger,
      boxShadow: `0 0 0 3px ${colors.dangerSoft}`,
    },
  },
  input: {
    flex: 1,
    width: "100%",
    minWidth: 0,
    height: "50px",
    padding: 0,
    borderWidth: 0,
    borderStyle: "none",
    outline: "none",
    backgroundColor: "transparent",
    color: colors.textPrimary,
    fontFamily: fonts.ui,
    fontSize: fontSizes.input,
    lineHeight: lineHeights.body,
    "::placeholder": {
      color: colors.textMuted,
    },
  },
  leading: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    color: colors.textMuted,
  },
  trailing: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    color: colors.textMuted,
    fontSize: fontSizes.bodySm,
  },
  hint: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  error: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.danger,
  },
});

export function TextField({
  label,
  hint,
  error,
  leadingIcon,
  trailing,
  id,
  ...rest
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  return (
    <label {...stylex.props(styles.root)} htmlFor={inputId}>
      {label ? <span {...stylex.props(styles.label)}>{label}</span> : null}
      <span {...stylex.props(styles.field, error ? styles.fieldError : undefined)}>
        {leadingIcon ? (
          <span {...stylex.props(styles.leading)} aria-hidden="true">
            {leadingIcon}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? messageId : undefined}
          {...stylex.props(styles.input)}
          {...rest}
        />
        {trailing ? <span {...stylex.props(styles.trailing)}>{trailing}</span> : null}
      </span>
      {error ? (
        <span id={messageId} {...stylex.props(styles.error)}>
          {error}
        </span>
      ) : hint ? (
        <span id={messageId} {...stylex.props(styles.hint)}>
          {hint}
        </span>
      ) : null}
    </label>
  );
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

const textareaStyles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    width: "100%",
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  field: {
    width: "100%",
    minHeight: "104px",
    padding: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.md,
    boxShadow: shadows.xs,
    color: colors.textPrimary,
    fontFamily: fonts.ui,
    fontSize: fontSizes.input,
    lineHeight: lineHeights.body,
    resize: "none",
    outline: "none",
    "::placeholder": {
      color: colors.textMuted,
    },
    ":focus": {
      borderColor: colors.brand,
      boxShadow: `0 0 0 3px ${colors.brandSoft}`,
    },
  },
  hint: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
});

export function TextArea({ label, hint, id, ...rest }: TextAreaProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label {...stylex.props(textareaStyles.root)} htmlFor={inputId}>
      {label ? <span {...stylex.props(textareaStyles.label)}>{label}</span> : null}
      <textarea
        id={inputId}
        aria-describedby={hint ? `${inputId}-hint` : undefined}
        {...stylex.props(textareaStyles.field)}
        {...rest}
      />
      {hint ? (
        <span id={`${inputId}-hint`} {...stylex.props(textareaStyles.hint)}>
          {hint}
        </span>
      ) : null}
    </label>
  );
}
