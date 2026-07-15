import { writeFile } from "node:fs/promises";

const siteId = process.argv[2]?.trim() ?? "";

if (!/^[A-Za-z0-9_-]{6,}$/.test(siteId)) {
  console.error("Provide the BubblaV website identifier as the only argument.");
  process.exit(1);
}

await writeFile(
  new URL("../config.js", import.meta.url),
  `window.NORTH_STAR_CONFIG = Object.freeze({ bubblavSiteId: ${JSON.stringify(siteId)} });\n`,
  "utf8"
);

console.log("BubblaV website identifier written to config.js");
