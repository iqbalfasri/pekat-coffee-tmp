import { StarIcon as Star } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useRef } from "react";
import type { KeyboardEvent } from "react";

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
  const stars = [1, 2, 3, 4, 5];
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

  const focusedStar = value > 0 ? value : 1;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = Math.min(5, value + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = Math.max(1, value - 1);
    else if (event.key === "Home") next = 1;
    else if (event.key === "End") next = 5;
    if (next === null) return;

    event.preventDefault();
    onChange?.(next);
    buttonRefs.current[next - 1]?.focus();
  };

  return (
    <div
      {...stylex.props(styles.root)}
      role="radiogroup"
      aria-label="Rating"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
    >
      {stars.map((star) => (
        <button
          key={star}
          ref={(element) => {
            buttonRefs.current[star - 1] = element;
          }}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} bintang`}
          tabIndex={star === focusedStar ? 0 : -1}
          onClick={() => onChange?.(star)}
          {...stylex.props(styles.button, star <= value && styles.active)}
        >
          <StarIcon active={star <= value} size={size} />
        </button>
      ))}
    </div>
  );
}
