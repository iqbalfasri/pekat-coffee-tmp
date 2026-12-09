import path from "node:path";
import { fileURLToPath } from "node:url";

import stylex from "@stylexjs/unplugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    stylex.vite({
      useCSSLayers: {
        before: ["reset", "astryx-base", "astryx-theme", "app"],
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
    tanstackStart(),
    nitro(),
    viteReact(),
  ],
});

export default config;
