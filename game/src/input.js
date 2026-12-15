// Keyboard and mouse: click either picture, or steer the mirrored
// crosshair with arrows/WASD and mark with Enter/Space.
import { PANEL } from "./config.js";
import { audio } from "./audio.js";

function toPanel(game, sx, sy) {
  if (sy < PANEL.y || sy > PANEL.y + PANEL.h) return null;
  if (sx >= PANEL.leftX && sx <= PANEL.leftX + PANEL.w)
    return { panel: "left", x: sx - PANEL.leftX, y: sy - PANEL.y };
  if (sx >= PANEL.rightX && sx <= PANEL.rightX + PANEL.w)
    return { panel: "right", x: sx - PANEL.rightX, y: sy - PANEL.y };
  return null;
}

export function attachInput(canvas, game) {
  const scalePos = (ev) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((ev.clientX - r.left) / r.width) * 1280, y: ((ev.clientY - r.top) / r.height) * 720 };
  };

  canvas.addEventListener("mousemove", (ev) => {
    const p = scalePos(ev);
    const hit = toPanel(game, p.x, p.y);
    game.mouse = { x: p.x, y: p.y, panel: hit ? hit.panel : null };
    if (hit) game.cursor = { x: hit.x, y: hit.y };
    game.magnifier = ev.shiftKey;
  });

  canvas.addEventListener("mousedown", (ev) => {
    audio.unlock();
    const p = scalePos(ev);
    if (game.screen === "title") { game.startCampaign(); return; }
    if (game.screen === "clear") { game.nextScene(); return; }
    if (game.screen === "failed") { game.startScene(game.sceneIndex); return; }
    if (game.screen === "done") { game.startCampaign(); return; }
    // scene tabs along the bottom
    if (p.y >= 616 && p.y <= 650) {
      const i = Math.floor((p.x - 28) / 158);
      if (i >= 0 && i < 6 && p.x - 28 - i * 158 <= 148) { game.startScene(i); return; }
    }
    const hit = toPanel(game, p.x, p.y);
    if (hit) { game.cursor = { x: hit.x, y: hit.y }; game.guess(hit.x, hit.y); }
  });

  window.addEventListener("keydown", (ev) => {
    const k = ev.key.toLowerCase();
    audio.unlock();
    if (k === "shift") { game.magnifier = true; return; }
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) ev.preventDefault();
    const step = ev.shiftKey ? 4 : 14;
    if (k === "arrowleft" || k === "a") game.cursor.x = Math.max(8, game.cursor.x - step);
    else if (k === "arrowright" || k === "d") game.cursor.x = Math.min(PANEL.w - 8, game.cursor.x + step);
    else if (k === "arrowup" || k === "w") game.cursor.y = Math.max(8, game.cursor.y - step);
    else if (k === "arrowdown" || k === "s") game.cursor.y = Math.min(PANEL.h - 8, game.cursor.y + step);
    else if (k === "enter" || k === " ") {
      if (game.screen === "title" || game.screen === "done") game.startCampaign();
      else if (game.screen === "clear") game.nextScene();
      else if (game.screen === "failed") game.startScene(game.sceneIndex);
      else game.guess(game.cursor.x, game.cursor.y);
    }
    else if (k === "h") game.hint();
    else if (k === "m") game.say(audio.toggleMute() ? "Sound off" : "Sound on");
    else if (k === "r" && game.screen === "play") game.startScene(game.sceneIndex);
    else if (k >= "1" && k <= "6") game.startScene(Number(k) - 1);
  });

  window.addEventListener("keyup", (ev) => {
    if (ev.key.toLowerCase() === "shift") game.magnifier = false;
  });
}
