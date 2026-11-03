import { StarIcon as Star } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useId } from "react";

import { colors, duration, fonts, fontSizes, fontWeights, space } from "#/styles/tokens.stylex";

interface RatingStarsProps {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: "2px",
  },
  button: {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "44px",
    borderRadius: "9999px",
    color: colors.borderStrong,
    transitionProperty: "color, transform",
    transitionDuration: duration.fast,
    ":hover": {
      color: colors.secondary,
      transform: "scale(1.06)",
    },
    ":active": {
      transform: "scale(0.94)",
    },
  },
  active: {
    color: colors.secondary,
  },
  sm: { width: "18px", height: "18px" },
  md: { width: "22px", height: "22px" },
  lg: { width: "30px", height: "30px" },
  readonly: {
    cursor: "default",
  },
  value: {
    marginLeft: space.sm,
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textSecondary,
    fontVariantNumeric: "tabular-nums",
  },
});

function StarIcon({ active, size }: { active: boolean; size: "sm" | "md" | "lg" }) {
  const dimension = size === "sm" ? 16 : size === "md" ? 20 : 28;
  return <Star size={dimension} weight={active ? "fill" : "regular"} aria-hidden="true" />;
}

export function RatingStars({
  value,
  onChange,
  readOnly = false,
  size = "md",
  showValue = false,
}: RatingStarsProps) {
  const groupId = useId();
  const stars = [1, 2, 3, 4, 5];

  if (readOnly) {
    return (
      <span {...stylex.props(styles.root)} role="img" aria-label={`Rating ${value} dari 5`}>
        {stars.map((star) => (
          <span
            key={star}
            {...stylex.props(styles.readonly, star <= value ? styles.active : undefined)}
          >
            <StarIcon active={star <= value} size={size} />
          </span>
        ))}
        {showValue ? <span {...stylex.props(styles.value)}>{value.toFixed(1)}</span> : null}
      </span>
    );
  }

  return (
    <div {...stylex.props(styles.root)} role="radiogroup" aria-labelledby={groupId}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} bintang`}
          onClick={() => onChange?.(star)}
          {...stylex.props(styles.button, star <= value && styles.active)}
        >
          <StarIcon active={star <= value} size={size} />
        </button>
      ))}
    </div>
  );
}
