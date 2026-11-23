import { XIcon as X } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  shadows,
  sizes,
  space,
  zIndex,
} from "#/styles/tokens.stylex";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}

const fadeIn = stylex.keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
});

const slideUp = stylex.keyframes({
  from: { opacity: 0, transform: "translateY(24px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

const styles = stylex.create({
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: zIndex.sheet,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    backgroundColor: colors.overlay,
    animationName: fadeIn,
    animationDuration: duration.fast,
    animationTimingFunction: "ease-out",
    animationFillMode: "both",
  },
  sheet: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: sizes.sheet,
    maxHeight: "88dvh",
    paddingBottom: "env(safe-area-inset-bottom)",
    backgroundColor: colors.surfaceRaised,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    boxShadow: shadows.lg,
    animationName: slideUp,
    animationDuration: duration.slow,
    animationTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    animationFillMode: "both",
    outline: "none",
  },
  handle: {
    width: "36px",
    height: "4px",
    flexShrink: 0,
    alignSelf: "center",
    marginTop: space.sm,
    borderRadius: radius.full,
    backgroundColor: colors.borderStrong,
  },
  header: {
    position: "relative",
    flexShrink: 0,
    paddingTop: space.lg,
    paddingBottom: space.sm,
    paddingInline: space.xl,
    paddingRight: "56px",
  },
  title: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: "-0.02em",
    color: colors.textPrimary,
  },
  description: {
    marginTop: "4px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  close: {
    position: "absolute",
    top: "12px",
    right: space.md,
    display: "grid",
    placeItems: "center",
    width: "40px",
    height: "40px",
    borderRadius: radius.full,
    color: colors.textSecondary,
    backgroundColor: colors.surfaceMuted,
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    ":hover": {
      color: colors.textPrimary,
      backgroundColor: colors.border,
    },
  },
  body: {
    overflowY: "auto",
    overscrollBehavior: "contain",
    paddingInline: space.xl,
    paddingBottom: space.xl,
    WebkitOverflowScrolling: "touch",
  },
  footer: {
    flexShrink: 0,
    padding: space.lg,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
    backgroundColor: colors.surfaceRaised,
  },
});

export function BottomSheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: BottomSheetProps) {
  const [mounted, setMounted] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open || !mounted) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      sheetRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !sheetRef.current) return;
      const focusable = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === sheetRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, mounted]);

  if (!open || !mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      {...stylex.props(styles.overlay)}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        {...stylex.props(styles.sheet)}
      >
        <div {...stylex.props(styles.handle)} aria-hidden="true" />
        {title ? (
          <div {...stylex.props(styles.header)}>
            <h2 id={titleId} {...stylex.props(styles.title)}>
              {title}
            </h2>
            {description ? <p {...stylex.props(styles.description)}>{description}</p> : null}
            <button
              type="button"
              aria-label="Tutup"
              onClick={onClose}
              {...stylex.props(styles.close)}
            >
              <X size={18} weight="bold" />
            </button>
          </div>
        ) : (
          <div style={{ height: "8px" }} />
        )}
        <div {...stylex.props(styles.body)}>{children}</div>
        {footer ? <div {...stylex.props(styles.footer)}>{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
