import * as stylex from "@stylexjs/stylex";
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { CaffeineReminderWatcher } from "#/components/system/CaffeineReminderWatcher";
import { DevStyleXInject } from "#/components/system/DevStyleXInject";
import { AppStoreProvider } from "#/providers/AppStoreProvider";
import { AppTheme } from "#/providers/AppTheme";
import { AuthProvider } from "#/providers/AuthProvider";
import { ToastProvider } from "#/providers/ToastProvider";
import { colors, fontSizes, fonts, fontWeights, radius, space } from "#/styles/tokens.stylex";

import appCss from "../styles/global.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=5",
      },
      { name: "theme-color", content: "#FAFAF7" },
      { name: "color-scheme", content: "light dark" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "Pekat Coffee" },
      { title: "Pekat Coffee — Barista Assistant" },
      {
        name: "description",
        content:
          "Kalkulator resep, timer seduh terpandu, dan jurnal rasa untuk V60, AeroPress, French Press, Moka Pot, dan Cold Brew.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icon-180.png" },
      {
        rel: "icon",
        href: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22><rect width=%2264%22 height=%2264%22 rx=%2218%22 fill=%22%23582F0E%22/><path d=%22M24 16h16M26 16v12l-8 16a6 6 0 0 0 5 9h18a6 6 0 0 0 5-9l-8-16V16%22 fill=%22none%22 stroke=%22%23F8F5EC%22 stroke-width=%223%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/></svg>",
      },
    ],
  }),
  shellComponent: RootDocument,
  errorComponent: RootError,
  notFoundComponent: RootNotFound,
});

const fallbackStyles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: space.md,
    padding: space["3xl"],
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.title,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    margin: 0,
  },
  message: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    color: colors.textSecondary,
    margin: 0,
  },
  link: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "44px",
    paddingInline: space.lg,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    color: colors.onBrand,
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    textDecoration: "none",
  },
});

function RootError({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : "";
  return (
    <main {...stylex.props(fallbackStyles.root)}>
      <h1 {...stylex.props(fallbackStyles.title)}>Ada yang tidak beres</h1>
      <p {...stylex.props(fallbackStyles.message)}>
        {message || "Terjadi kesalahan tak terduga. Coba muat ulang halamannya."}
      </p>
      <a href="/" {...stylex.props(fallbackStyles.link)}>
        Kembali ke beranda
      </a>
    </main>
  );
}

function RootNotFound() {
  return (
    <main {...stylex.props(fallbackStyles.root)}>
      <h1 {...stylex.props(fallbackStyles.title)}>Halaman tidak ditemukan</h1>
      <p {...stylex.props(fallbackStyles.message)}>
        Alamat ini tidak ada di Pekat Coffee. Mungkin sudah dipindah atau salah ketik.
      </p>
      <a href="/" {...stylex.props(fallbackStyles.link)}>
        Kembali ke beranda
      </a>
    </main>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-astryx-theme="butter" suppressHydrationWarning>
      <head>
        <HeadContent />
        <DevStyleXInject />
      </head>
      <body>
        <AppStoreProvider>
          <AppTheme>
            <ToastProvider>
              <AuthProvider>
                <CaffeineReminderWatcher />
                {children}
              </AuthProvider>
            </ToastProvider>
          </AppTheme>
        </AppStoreProvider>
        <Scripts />
      </body>
    </html>
  );
}
