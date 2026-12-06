import "@tanstack/react-start/server-only";
import type { LibSQLDatabase } from "drizzle-orm/libsql";

import { relations } from "./relations";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL belum diset");

export const db: LibSQLDatabase<typeof relations> = url.startsWith("file:")
  ? (await import("drizzle-orm/libsql/node")).drizzle({
      connection: { url },
      relations,
    })
  : (await import("drizzle-orm/libsql/web")).drizzle({
      connection: { url, authToken: process.env.DATABASE_AUTH_TOKEN },
      relations,
    });
