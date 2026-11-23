import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { CaffeineReminderWatcher } from "#/components/system/CaffeineReminderWatcher";
import { DevStyleXInject } from "#/components/system/DevStyleXInject";
import { themeInitScript } from "#/lib/theme";
import { AppStoreProvider } from "#/providers/AppStoreProvider";
import { AuthProvider } from "#/providers/AuthProvider";
import { ToastProvider } from "#/providers/ToastProvider";

import appCss from "../styles/global.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=5",
      },
      { name: "theme-color", content: "#F6F4EC" },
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
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <HeadContent />
        <DevStyleXInject />
      </head>
      <body>
        <AppStoreProvider>
          <ToastProvider>
            <AuthProvider>
              <CaffeineReminderWatcher />
              {children}
            </AuthProvider>
          </ToastProvider>
        </AppStoreProvider>
        <Scripts />
      </body>
    </html>
  );
}
