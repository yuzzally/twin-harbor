// TWIN HARBOR boot: canvas, fixed-step-ish loop, screenshot staging hook.
import { Game } from "./state.js";
import { draw } from "./render.js";
import { attachInput } from "./input.js";
import { stageShot } from "./shots.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const game = new Game();

const params = new URLSearchParams(location.search);
stageShot(game, params.get("shot"));

attachInput(canvas, game);
window.__game = game;

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  game.update(dt);
  draw(ctx, game, now / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
