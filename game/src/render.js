// Frame rendering: twin painted panels, gold markers on every find, a big
// remaining counter, scene tabs, found list, hint ring and magnifier.
import { PANEL, SCENES, TOTAL_DIFFS } from "./config.js";
import { drawScene } from "./scenes.js";

const INK = "#f4ecd8";
const GOLD = "#ffd94a";

function rr(ctx, x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function text(ctx, str, x, y, size, color = INK, align = "left", weight = "bold") {
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillStyle = color; ctx.fillText(str, x, y);
}
function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function drawPanel(ctx, game, side, ox, t) {
  ctx.save();
  rr(ctx, ox - 4, PANEL.y - 4, PANEL.w + 8, PANEL.h + 8, 14, "#0c0f24");
  ctx.strokeStyle = "rgba(255,217,74,0.55)"; ctx.lineWidth = 2; ctx.stroke();
  ctx.translate(ox, PANEL.y);
  ctx.beginPath(); ctx.roundRect(0, 0, PANEL.w, PANEL.h, 10); ctx.clip();
  drawScene(ctx, game.scene, side, t);

  // hint ring on both panels
  if (game.hintTarget !== null && game.hintT > 0) {
    const d = game.scene.diffs[game.hintTarget];
    const pulse = 1 + Math.sin(t * 7) * 0.14;
    ctx.beginPath(); ctx.arc(d.x, d.y, (d.r + 16) * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(155,231,255,0.95)"; ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(d.x, d.y, (d.r + 30) * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(155,231,255,0.4)"; ctx.lineWidth = 2.5; ctx.stroke();
  }

  // gold markers on found differences, mirrored on both pictures
  game.scene.diffs.forEach((d, i) => {
    if (!game.found.has(i)) return;
    const r = Math.min(46, Math.max(25, d.r - 2));
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(20,16,40,0.55)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x + r * 0.72, d.y - r * 0.72, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#2e9e5b"; ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(d.x + r * 0.72 - 5.5, d.y - r * 0.72);
    ctx.lineTo(d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 4.5);
    ctx.lineTo(d.x + r * 0.72 + 6, d.y - r * 0.72 - 5);
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
  });

  // miss marks
  for (const m of game.marks) {
    ctx.globalAlpha = 1 - m.t / 0.9;
    ctx.strokeStyle = "#ff5a5a"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(m.x - 13, m.y - 13); ctx.lineTo(m.x + 13, m.y + 13);
    ctx.moveTo(m.x + 13, m.y - 13); ctx.lineTo(m.x - 13, m.y + 13);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // keyboard cursor, mirrored so both pictures can be compared
  if (game.screen === "play") {
    const { x, y } = game.cursor;
    ctx.strokeStyle = side === "left" ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
    for (const [dx, dy] of [[0, -24], [0, 24], [-24, 0], [24, 0]]) {
      ctx.beginPath(); ctx.moveTo(x + dx * 0.72, y + dy * 0.72); ctx.lineTo(x + dx, y + dy); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fillStyle = GOLD; ctx.fill();
  }
  ctx.restore();

  text(ctx, side === "left" ? "ORIGINAL" : "TWIN", ox + 14, PANEL.y + 20, 15, "rgba(255,246,216,0.92)");
}

function drawMagnifier(ctx, game, t) {
  if (!game.magnifier || game.mouse.panel === null || game.screen !== "play") return;
  const ox = game.mouse.panel === "left" ? PANEL.leftX : PANEL.rightX;
  const px = game.mouse.x - ox, py = game.mouse.y - PANEL.y;
  const R = 80, zoom = 1.8;
  ctx.save();
  ctx.beginPath(); ctx.arc(game.mouse.x, game.mouse.y, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(game.mouse.x, game.mouse.y);
  ctx.scale(zoom, zoom);
  ctx.translate(-px, -py);
  drawScene(ctx, game.scene, game.mouse.panel, t);
  ctx.restore();
  ctx.beginPath(); ctx.arc(game.mouse.x, game.mouse.y, R, 0, Math.PI * 2);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(game.mouse.x, game.mouse.y, R + 5, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(12,15,36,0.8)"; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, "MAGNIFIER", game.mouse.x, game.mouse.y + R + 20, 14, GOLD, "center");
}

function drawHud(ctx, game) {
  const bg = ctx.createLinearGradient(0, 0, 0, 720);
  bg.addColorStop(0, "#171b3a"); bg.addColorStop(1, "#10142b");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 1280, 720);

  text(ctx, "TWIN HARBOR", 28, 30, 30, GOLD);
  text(ctx, `${game.sceneIndex + 1}. ${game.scene.name} - ${game.scene.place}`, 28, 64, 17, "#c9d2f2", "left", "normal");

  // the counter the whole game hangs on
  const remain = game.remaining;
  rr(ctx, 508, 12, 264, 66, 16, remain === 0 ? "#1e5a3a" : "#232a52");
  ctx.strokeStyle = GOLD; ctx.lineWidth = 2.5; ctx.stroke();
  text(ctx, remain === 0 ? "ALL FOUND!" : `${remain} LEFT`, 640, 38, 36, remain === 0 ? "#8ff0b3" : GOLD, "center");
  text(ctx, `found ${game.found.size} of ${game.scene.diffs.length} differences`, 640, 66, 15, "#c9d2f2", "center", "normal");

  const urgent = game.timeLeft <= 30 && game.screen === "play";
  text(ctx, `TIME ${fmtTime(game.timeLeft)}`, 1252, 28, 25, urgent ? "#ff7a7a" : INK, "right");
  text(ctx, `SCORE ${game.totalScore}`, 1252, 56, 19, GOLD, "right");
  text(ctx, `hints ${"●".repeat(game.hintsLeft)}${"○".repeat(3 - game.hintsLeft)}   combo x${Math.max(1, game.combo)}`, 1252, 80, 15, "#c9d2f2", "right", "normal");

  // time bar
  const frac = Math.max(0, game.timeLeft / game.scene.time);
  rr(ctx, 28, 90, 1224, 7, 3.5, "#232a52");
  rr(ctx, 28, 90, 1224 * frac, 7, 3.5, urgent ? "#ff5a5a" : "#57c98a");
}

function drawBottom(ctx, game) {
  // scene tabs
  SCENES.forEach((s, i) => {
    const x = 28 + i * 158, y = 616, w = 148, h = 34;
    const active = i === game.sceneIndex;
    const locked = i >= game.unlocked;
    rr(ctx, x, y, w, h, 9, active ? "#3a2f12" : locked ? "#171b3a" : "#232a52");
    ctx.strokeStyle = active ? GOLD : "rgba(160,175,220,0.4)"; ctx.lineWidth = active ? 2.5 : 1.5; ctx.stroke();
    const stars = game.stars[i] ? " " + "★".repeat(game.stars[i]) : "";
    text(ctx, locked ? `${i + 1}. locked` : `${i + 1}. ${s.name.split(" ")[0]}${stars}`,
      x + w / 2, y + h / 2, 15, locked ? "#6b76a3" : active ? GOLD : INK, "center");
  });
  text(ctx, `${TOTAL_DIFFS} differences in all`, 1252, 633, 15, "#8fa0cc", "right", "normal");

  // found list chips
  const diffs = game.scene.diffs;
  diffs.forEach((d, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const x = 28 + col * 246, y = 658 + row * 30;
    const got = game.found.has(i);
    rr(ctx, x, y, 236, 25, 12, got ? "rgba(46,158,91,0.28)" : "rgba(35,42,82,0.75)");
    text(ctx, got ? `✓ ${d.label}` : `${i + 1}.  ? ? ?`, x + 12, y + 13, 14.5,
      got ? "#8ff0b3" : "#7784ad", "left", got ? "bold" : "normal");
  });
}

function overlayCard(ctx, title, lines, footer) {
  ctx.fillStyle = "rgba(10,12,30,0.62)"; ctx.fillRect(0, 0, 1280, 720);
  rr(ctx, 340, 196, 600, 330, 22, "rgba(23,27,58,0.97)");
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, title, 640, 252, 44, GOLD, "center");
  lines.forEach((ln, i) => text(ctx, ln, 640, 306 + i * 34, 20, INK, "center", "normal"));
  text(ctx, footer, 640, 486, 19, "#8ff0b3", "center");
}

export function draw(ctx, game, t) {
  drawHud(ctx, game);
  drawPanel(ctx, game, "left", PANEL.leftX, t);
  drawPanel(ctx, game, "right", PANEL.rightX, t);
  drawBottom(ctx, game);
  drawMagnifier(ctx, game, t);

  if (game.pop) {
    const p = game.pop;
    const rise = p.t * 34;
    ctx.globalAlpha = Math.max(0, 1 - p.t / 1.6);
    ctx.shadowColor = "rgba(10,12,30,0.95)"; ctx.shadowBlur = 7;
    text(ctx, p.label, PANEL.leftX + p.x, PANEL.y + p.y - 44 - rise, 21, GOLD, "center");
    text(ctx, p.label, PANEL.rightX + p.x, PANEL.y + p.y - 44 - rise, 21, GOLD, "center");
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
  if (game.messageT > 0 && game.screen === "play") {
    const w = Math.max(300, game.message.length * 10.5);
    rr(ctx, 640 - w / 2, 566, w, 34, 17, "rgba(12,15,36,0.88)");
    ctx.strokeStyle = "rgba(255,217,74,0.6)"; ctx.lineWidth = 1.6; ctx.stroke();
    text(ctx, game.message, 640, 584, 17, INK, "center", "normal");
  }

  if (game.screen === "title") {
    overlayCard(ctx, "TWIN HARBOR", [
      "Six painted places, each shown twice.",
      "The twin picture hides small changes.",
      "Click a difference on either picture to mark it.",
      "Arrows + Enter work too. H = hint, hold Shift = magnifier.",
      "Wrong guesses cost 5 seconds. Beat the clock!",
    ], "Press ENTER or click to start the hunt");
  } else if (game.screen === "clear") {
    overlayCard(ctx, "SCENE CLEAR!", [
      `${game.scene.name}: all ${game.scene.diffs.length} differences found`,
      `Stars ${"★".repeat(game.stars[game.sceneIndex])}${"☆".repeat(3 - game.stars[game.sceneIndex])}    misses ${game.misses}    hints left ${game.hintsLeft}`,
      `Time bonus +${game.timeBonus || 0}    scene score ${game.sceneScore}`,
      `Total score ${game.totalScore}`,
    ], "Press ENTER for the next scene");
  } else if (game.screen === "failed") {
    overlayCard(ctx, "TIME IS UP", [
      `${game.scene.name}: ${game.found.size} of ${game.scene.diffs.length} found`,
      `${game.remaining} differences slipped away with the tide.`,
      `Total score ${game.totalScore}`,
    ], "Press ENTER to retry this scene");
  } else if (game.screen === "done") {
    const totalStars = game.stars.reduce((a, b) => a + b, 0);
    overlayCard(ctx, "HARBOR MASTER!", [
      `All six scenes cleared, ${TOTAL_DIFFS} differences found`,
      `Stars ${totalStars} of 18    best combo x${game.bestCombo}`,
      `Final score ${game.totalScore}`,
    ], "Press ENTER to hunt again");
  }
}
