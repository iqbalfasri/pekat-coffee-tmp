import {
  BookOpenIcon as BookOpen,
  ClockCounterClockwiseIcon as ClockCounterClockwise,
  HouseIcon as House,
  UserIcon as User,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link, useLocation } from "@tanstack/react-router";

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
  sizes,
  zIndex,
} from "#/styles/tokens.stylex";

const ITEMS = [
  { to: "/", label: "Home", icon: House, exact: true },
  { to: "/recipes", label: "Resep", icon: BookOpen, exact: false },
  { to: "/history", label: "Riwayat", icon: ClockCounterClockwise, exact: false },
  { to: "/profile", label: "Profil", icon: User, exact: false },
] as const;

const styles = stylex.create({
  nav: {
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: zIndex.nav,
    display: "flex",
    width: "100%",
    maxWidth: sizes.content,
    height: "calc(64px + env(safe-area-inset-bottom))",
    paddingBottom: "env(safe-area-inset-bottom)",
    backgroundColor: colors.surfaceRaised,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
    boxShadow: shadows.md,
  },
  item: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "2px",
    minWidth: 0,
    color: colors.textMuted,
    transitionProperty: "color",
    transitionDuration: duration.fast,
  },
  itemActive: {
    color: colors.textPrimary,
  },
  iconWrap: {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "28px",
    borderRadius: radius.full,
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
  },
  iconWrapActive: {
    backgroundColor: colors.accent,
    color: colors.onAccent,
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    lineHeight: 1,
    letterSpacing: "0.01em",
  },
  labelActive: {
    fontWeight: fontWeights.semibold,
  },
});

export function BottomNav() {
  const location = useLocation();

  return (
    <nav {...stylex.props(styles.nav, glass.strong)} aria-label="Navigasi utama">
      {ITEMS.map((item) => {
        const active = item.exact
          ? location.pathname === item.to
          : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
        const Icon = item.icon;

        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            {...stylex.props(styles.item, active && styles.itemActive)}
          >
            <span {...stylex.props(styles.iconWrap, active && styles.iconWrapActive)}>
              <Icon
                size={ICON_SIZE.lgPlus}
                weight={active ? "bold" : "regular"}
                aria-hidden="true"
              />
            </span>
            <span {...stylex.props(styles.label, active && styles.labelActive)}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
