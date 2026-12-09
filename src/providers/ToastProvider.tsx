import {
  CheckIcon as Check,
  InfoIcon as Info,
  WarningIcon as Warning,
  XIcon as X,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

import { ICON_SIZE } from "#/lib/constant";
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
  zIndex,
} from "#/styles/tokens.stylex";

type ToastVariant = "success" | "info" | "warning" | "danger";

interface ToastOptions {
  variant?: ToastVariant;
  duration?: number;
}

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, options?: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toastIn = stylex.keyframes({
  from: { opacity: 0, transform: "translateY(10px) scale(0.98)" },
  to: { opacity: 1, transform: "translateY(0) scale(1)" },
});

const styles = stylex.create({
  viewport: {
    position: "fixed",
    left: "50%",
    bottom: "calc(88px + env(safe-area-inset-bottom))",
    transform: "translateX(-50%)",
    width: "calc(100% - 32px)",
    maxWidth: "398px",
    zIndex: zIndex.toast,
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    pointerEvents: "none",
  },
  toast: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    paddingBlock: space.md,
    paddingInline: space.lg,
    backgroundColor: colors.focusSurfaceRaised,
    color: colors.focusText,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
    borderRadius: radius.md,
    boxShadow: shadows.lg,
    animationName: toastIn,
    animationDuration: duration.base,
    animationTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    animationFillMode: "both",
    pointerEvents: "auto",
  },
  icon: {
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    width: "28px",
    height: "28px",
    borderRadius: radius.full,
    backgroundColor: colors.focusCanvas,
  },
  success: { color: colors.focusAccent },
  info: { color: colors.focusText },
  warning: { color: colors.focusWarning },
  danger: { color: colors.focusDanger },
  message: {
    flex: 1,
    minWidth: 0,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    lineHeight: 1.4,
  },
  close: {
    display: "grid",
    placeItems: "center",
    width: "32px",
    height: "32px",
    flexShrink: 0,
    borderRadius: radius.full,
    color: colors.focusTextMuted,
    backgroundColor: "transparent",
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    ":hover": {
      backgroundColor: colors.focusSurface,
      color: colors.focusText,
    },
  },
});

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === "warning" || variant === "danger") {
    return <Warning size={ICON_SIZE.sm} weight="bold" />;
  }
  if (variant === "info") {
    return <Info size={ICON_SIZE.sm} weight="bold" />;
  }
  return <Check size={ICON_SIZE.sm} weight="bold" />;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);
  const timersRef = useRef(new Map<number, number>());

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
    const timer = timersRef.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const showToast = useCallback(
    (message: string, options: ToastOptions = {}) => {
      idRef.current += 1;
      const id = idRef.current;
      const toast: ToastItem = {
        id,
        message,
        variant: options.variant ?? "success",
      };
      setToasts((current) => [...current.slice(-2), toast]);
      const timer = window.setTimeout(() => dismiss(id), options.duration ?? 3200);
      timersRef.current.set(id, timer);
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div {...stylex.props(styles.viewport)} aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} data-tone="focus" {...stylex.props(styles.toast, glass.strong)}>
            <span
              {...stylex.props(
                styles.icon,
                toast.variant === "success" && styles.success,
                toast.variant === "info" && styles.info,
                toast.variant === "warning" && styles.warning,
                toast.variant === "danger" && styles.danger,
              )}
            >
              <ToastIcon variant={toast.variant} />
            </span>
            <span {...stylex.props(styles.message)}>{toast.message}</span>
            <button
              type="button"
              aria-label="Tutup notifikasi"
              onClick={() => dismiss(toast.id)}
              {...stylex.props(styles.close)}
            >
              <X size={ICON_SIZE.sm} weight="bold" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const value = useContext(ToastContext);
  if (!value) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return value;
}
