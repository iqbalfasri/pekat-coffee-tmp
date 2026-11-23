import "dotenv/config";
import { pathToFileURL } from "node:url";

import { seedMethod } from "./method";

const seeds = [seedMethod];

export async function seed() {
  for (const run of seeds) {
    await run();
  }
  console.log(`Seed selesai: ${seeds.length} data`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await seed();
}
