import path from "node:path";
import { fileURLToPath } from "node:url";

import stylex from "@stylexjs/unplugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    stylex.vite({
      useCSSLayers: {
        before: ["reset", "base"],
        after: ["utilities"],
        prefix: "pekat-coffee",
      },
      dev: process.env.NODE_ENV === "development",
      devMode: "css-only",
      runtimeInjection: false,
      devPersistToDisk: true,
      aliases: {
        "#/*": [path.join(rootDir, "src/*")],
      },
    }),
    tanstackStart({
      spa: {
        enabled: true,
      },
    }),
    viteReact(),
  ],
});

export default config;
