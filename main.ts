// TWIN HARBOR hand-in program (Node 22, standard library only).
// Six painted scenes, 54 differences, gold markers and a remaining counter.
// The game is the static site in game/ (open game/index.html in desktop
// Chrome; no network, no build step). This program copies game/ and
// screenshots/ beside it into the output directory (/output in the grader,
// MAKEFUN_OUTPUT_DIR elsewhere) and writes dossier.json there with the
// kit's buildDossier from vendor/makefun-game.ts (unchanged).
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("TWIN HARBOR dossier written to", join(out, "dossier.json"));
} catch (err) {
  console.error("dossier refused:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
