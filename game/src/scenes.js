// Painted scenes: six original places drawn entirely in canvas code.
// Both panels call drawScene with the same prop list; the right panel
// applies the scene's differences, so the pair is near-identical by design.
import { seededPoints } from "./random.js";

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function circ(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, w = 2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.stroke();
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, v + amt));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

const painters = {
  moon(ctx, p) {
    // crescent: outer arc swept back by an inner quadratic curve
    ctx.beginPath();
    ctx.arc(0, 0, 26, Math.PI * 0.32, Math.PI * 1.68);
    ctx.quadraticCurveTo(16, 0, Math.cos(Math.PI * 0.32) * 26, Math.sin(Math.PI * 0.32) * 26);
    ctx.closePath();
    ctx.fillStyle = p.c; ctx.fill();
    ctx.strokeStyle = "rgba(180,150,90,0.65)"; ctx.lineWidth = 1.6; ctx.stroke();
    circ(ctx, -13, 9, 4, "rgba(180,150,90,0.5)");
    circ(ctx, -16, -7, 3, "rgba(180,150,90,0.45)");
    const g = ctx.createRadialGradient(-6, 0, 4, -6, 0, 46);
    g.addColorStop(0, "rgba(247,227,161,0.28)"); g.addColorStop(1, "rgba(247,227,161,0)");
    circ(ctx, -6, 0, 46, g);
  },
  star(ctx, p) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 6 : 15;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = p.c; ctx.fill();
    ctx.strokeStyle = "rgba(120,80,20,0.55)"; ctx.lineWidth = 1.5; ctx.stroke();
  },
  planet(ctx, p) {
    circ(ctx, 0, 0, 24, p.c);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = shade(p.c, -38); ctx.fillRect(-24, -6, 48, 7); ctx.fillRect(-24, 8, 48, 5);
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 4, 40, 10, -0.22, 0, Math.PI * 2);
    ctx.strokeStyle = "#f2d8a7"; ctx.lineWidth = 5; ctx.stroke();
  },
  bird(ctx, p) {
    ctx.strokeStyle = p.c; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(-11, 2, 12, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(11, 2, 12, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
    circ(ctx, 0, 4, 4, p.c);
  },
  lighthouse(ctx, p) {
    tri(ctx, -20, 92, 20, 92, 13, -52, p.c);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-20, 92); ctx.lineTo(20, 92); ctx.lineTo(13, -52); ctx.lineTo(-13, -52); ctx.closePath(); ctx.clip();
    ctx.fillStyle = "#c94f4f"; ctx.fillRect(-22, 34, 44, 24); ctx.fillRect(-22, -26, 44, 22);
    ctx.restore();
    rr(ctx, -16, -74, 32, 24, 4); ctx.fillStyle = "#2c2c3a"; ctx.fill();
    circ(ctx, 0, -62, 8, "#ffe9a8");
    tri(ctx, -20, -74, 20, -74, 0, -94, "#2c2c3a");
    const g = ctx.createLinearGradient(0, -62, -150, -30);
    g.addColorStop(0, "rgba(255,233,168,0.35)"); g.addColorStop(1, "rgba(255,233,168,0)");
    ctx.fillStyle = g; tri(ctx, 0, -62, -150, -92, -150, -18, g);
  },
  house(ctx, p) {
    rr(ctx, -38, -28, 76, 78, 3); ctx.fillStyle = p.c; ctx.fill();
    tri(ctx, -46, -28, 46, -28, 0, -68, shade(p.c, -55));
    rr(ctx, -10, 14, 20, 36, 8); ctx.fillStyle = shade(p.c, -70); ctx.fill();
    circ(ctx, 5, 32, 2.5, "#ffd27a");
    for (const wx of [-26, 16]) {
      rr(ctx, wx, -12, 16, 18, 2); ctx.fillStyle = "#ffe9a8"; ctx.fill();
      line(ctx, wx + 8, -12, wx + 8, 6, shade(p.c, -60), 2);
      line(ctx, wx, -3, wx + 16, -3, shade(p.c, -60), 2);
    }
    rr(ctx, 22, -62, 10, 22, 2); ctx.fillStyle = shade(p.c, -45); ctx.fill();
  },
  lantern(ctx, p) {
    line(ctx, 0, -34, 0, -18, "rgba(20,16,40,0.7)", 2);
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
    g.addColorStop(0, "rgba(255,220,150,0.55)"); g.addColorStop(1, "rgba(255,220,150,0)");
    circ(ctx, 0, 0, 34, g);
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 21, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    ctx.strokeStyle = shade(p.c, -60); ctx.lineWidth = 1.6;
    for (const dx of [-10, 0, 10]) { ctx.beginPath(); ctx.ellipse(dx * 0.4, 0, 8, 20, 0, 0, Math.PI * 2); ctx.stroke(); }
    rr(ctx, -8, -24, 16, 6, 2); ctx.fillStyle = "#5d4037"; ctx.fill();
    rr(ctx, -8, 18, 16, 6, 2); ctx.fillStyle = "#5d4037"; ctx.fill();
    line(ctx, 0, 24, 0, 36, "#c94f4f", 3);
  },
  lanternString(ctx, p) {
    ctx.beginPath(); ctx.moveTo(-110, -16); ctx.quadraticCurveTo(0, 26, 110, -16);
    ctx.strokeStyle = "rgba(20,16,40,0.65)"; ctx.lineWidth = 2; ctx.stroke();
    const cols = [p.c, "#ffb3a0", "#9be7ff", "#ffd27a", "#b8e6a0"];
    for (let i = 0; i < 7; i++) {
      const t = i / 6, x = -110 + t * 220;
      const y = -16 + 2 * t * (1 - t) * 42;
      const g = ctx.createRadialGradient(x, y + 12, 1, x, y + 12, 20);
      g.addColorStop(0, "rgba(255,220,150,0.5)"); g.addColorStop(1, "rgba(255,220,150,0)");
      circ(ctx, x, y + 12, 20, g);
      ctx.beginPath(); ctx.ellipse(x, y + 12, 9, 11, 0, 0, Math.PI * 2);
      ctx.fillStyle = cols[i % cols.length]; ctx.fill();
      line(ctx, x, y, x, y + 2, "rgba(20,16,40,0.7)", 2);
    }
  },
  boat(ctx, p) {
    line(ctx, 0, -64, 0, 8, "#4a3220", 4);
    tri(ctx, 4, -62, 4, 2, 44, 2, p.c);
    tri(ctx, -4, -52, -4, 2, -34, 2, shade(p.c, 42));
    tri(ctx, 0, -64, 20, -56, 0, -48, "#ffd27a");
    ctx.beginPath(); ctx.moveTo(-52, 10); ctx.lineTo(52, 10); ctx.lineTo(36, 34); ctx.lineTo(-36, 34); ctx.closePath();
    ctx.fillStyle = shade(p.c, -48); ctx.fill();
    ctx.fillStyle = "#f2e3c9"; ctx.fillRect(-52, 10, 104, 6);
    circ(ctx, -22, 24, 5, "#ffe9a8"); circ(ctx, 0, 24, 5, "#ffe9a8"); circ(ctx, 22, 24, 5, "#ffe9a8");
    ctx.strokeStyle = "rgba(190,230,255,0.65)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(-30, 42, 16, 0.15, Math.PI - 0.4); ctx.stroke();
    ctx.beginPath(); ctx.arc(28, 44, 20, 0.15, Math.PI - 0.4); ctx.stroke();
  },
  cat(ctx, p) {
    ctx.beginPath(); ctx.ellipse(0, 12, 20, 15, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    circ(ctx, 14, -6, 13, p.c);
    tri(ctx, 4, -14, 8, -28, 14, -16, p.c);
    tri(ctx, 16, -16, 24, -28, 26, -12, p.c);
    circ(ctx, 10, -7, 2.2, "#ffd27a"); circ(ctx, 19, -7, 2.2, "#ffd27a");
    ctx.strokeStyle = p.c; ctx.lineWidth = 6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-18, 16); ctx.quadraticCurveTo(-34, 8, -30, -12); ctx.stroke();
    line(ctx, -6, 26, 16, 26, shade(p.c, 26), 5);
  },
  crate(ctx, p) {
    rr(ctx, -24, -20, 48, 42, 3); ctx.fillStyle = p.c; ctx.fill();
    ctx.strokeStyle = shade(p.c, -52); ctx.lineWidth = 3; ctx.strokeRect(-24, -20, 48, 42);
    line(ctx, -24, -20, 24, 22, shade(p.c, -40), 3);
    line(ctx, 24, -20, -24, 22, shade(p.c, -40), 3);
  },
  barrel(ctx, p) {
    ctx.beginPath(); ctx.ellipse(0, 0, 20, 26, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    ctx.strokeStyle = shade(p.c, -55); ctx.lineWidth = 3;
    for (const y of [-16, 0, 16]) { ctx.beginPath(); ctx.ellipse(0, y, 19, 6, 0, 0, Math.PI); ctx.stroke(); }
    ctx.beginPath(); ctx.ellipse(0, -25, 15, 5, 0, 0, Math.PI * 2); ctx.fillStyle = shade(p.c, 30); ctx.fill();
  },
  lamp(ctx, p) {
    line(ctx, 0, 44, 0, -26, "#23233c", 5);
    rr(ctx, -13, 40, 26, 7, 3); ctx.fillStyle = "#23233c"; ctx.fill();
    const g = ctx.createRadialGradient(0, -36, 2, 0, -36, 42);
    g.addColorStop(0, "rgba(255,226,160,0.6)"); g.addColorStop(1, "rgba(255,226,160,0)");
    circ(ctx, 0, -36, 42, g);
    circ(ctx, 0, -36, 13, p.c);
    tri(ctx, -17, -46, 17, -46, 0, -60, "#23233c");
  },
  flag(ctx, p) {
    line(ctx, 0, 26, 0, -30, "#4a3220", 3.5);
    ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(18, -36, 34, -27);
    ctx.quadraticCurveTo(18, -19, 0, -14); ctx.closePath(); ctx.fillStyle = p.c; ctx.fill();
    circ(ctx, 13, -24, 4, "#fff3d6");
  },
  sign(ctx, p) {
    line(ctx, 0, 34, 0, -6, "#4a3220", 5);
    rr(ctx, -34, -30, 68, 30, 5); ctx.fillStyle = p.c; ctx.fill();
    ctx.strokeStyle = "#f2d8a7"; ctx.lineWidth = 2.5; ctx.strokeRect(-29, -25, 58, 20);
    ctx.fillStyle = "#ffe9a8";
    ctx.fillRect(-20, -19, 40, 4); ctx.fillRect(-13, -11, 26, 4);
  },
  fishSign(ctx, p) {
    line(ctx, 0, 30, 0, -14, "#4a3220", 4);
    ctx.beginPath(); ctx.ellipse(-4, -22, 26, 13, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    tri(ctx, 18, -22, 36, -34, 36, -10, shade(p.c, -40));
    circ(ctx, -18, -25, 3.4, "#23233c");
    ctx.strokeStyle = shade(p.c, -55); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-8, -22, 10, -1, 1); ctx.stroke();
  },
  buoy(ctx, p) {
    tri(ctx, -16, 22, 16, 22, 8, -24, p.c);
    ctx.fillStyle = "#f2e3c9"; ctx.fillRect(-12, -2, 24, 9);
    circ(ctx, 0, -30, 7, "#ffd27a");
    ctx.strokeStyle = "rgba(190,230,255,0.7)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, 27, 26, 6, 0, 0, Math.PI * 2); ctx.stroke();
  },
  window(ctx, p) {
    rr(ctx, -36, -46, 72, 92, 34); ctx.fillStyle = "#7d5533"; ctx.fill();
    rr(ctx, -29, -39, 58, 78, 28); ctx.fillStyle = p.c; ctx.fill();
    circ(ctx, 12, -18, 9, "#fff3c9");
    ctx.fillStyle = "rgba(90,140,90,0.75)";
    ctx.beginPath(); ctx.ellipse(-14, 30, 26, 13, 0, Math.PI, 0); ctx.fill();
    line(ctx, 0, -39, 0, 39, "#7d5533", 4);
    line(ctx, -29, 0, 29, 0, "#7d5533", 4);
    rr(ctx, -42, 44, 84, 9, 3); ctx.fillStyle = "#5d4037"; ctx.fill();
  },
  clock(ctx, p, extra) {
    circ(ctx, 0, 0, 34, p.c);
    circ(ctx, 0, 0, 28, "#fdf6e3");
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      line(ctx, Math.cos(a) * 23, Math.sin(a) * 23, Math.cos(a) * 26, Math.sin(a) * 26, "#5d4037", 2.4);
    }
    line(ctx, 0, 0, -11, -13, "#2c2c3a", 4.5);
    line(ctx, 0, 0, 15, -9, "#2c2c3a", 3.5);
    if (extra === "clockHands") {
      line(ctx, 0, 0, 4, 22, "#c94f4f", 3);
      circ(ctx, 4, 22, 4.5, "#c94f4f");
    }
    circ(ctx, 0, 0, 3.6, "#c94f4f");
  },
  shelf(ctx, p) {
    rr(ctx, -78, 16, 156, 10, 3); ctx.fillStyle = p.c; ctx.fill();
    rr(ctx, -78, 78, 156, 10, 3); ctx.fillStyle = shade(p.c, -18); ctx.fill();
    line(ctx, -64, 26, -64, 42, shade(p.c, -50), 5);
    line(ctx, 64, 26, 64, 42, shade(p.c, -50), 5);
  },
  bread(ctx, p) {
    ctx.beginPath(); ctx.ellipse(0, 4, 27, 17, 0, Math.PI, 0); ctx.lineTo(27, 12); ctx.lineTo(-27, 12); ctx.closePath();
    ctx.fillStyle = p.c; ctx.fill();
    ctx.strokeStyle = shade(p.c, -55); ctx.lineWidth = 2.6;
    for (const dx of [-14, 0, 14]) { ctx.beginPath(); ctx.arc(dx, -4, 7, Math.PI * 1.15, Math.PI * 1.8); ctx.stroke(); }
  },
  jar(ctx, p) {
    rr(ctx, -17, -18, 34, 42, 9); ctx.fillStyle = "rgba(230,244,248,0.85)"; ctx.fill();
    rr(ctx, -14, -4, 28, 25, 7); ctx.fillStyle = p.c; ctx.fill();
    rr(ctx, -19, -26, 38, 10, 4); ctx.fillStyle = "#8a5f3a"; ctx.fill();
    circ(ctx, -6, 6, 4, shade(p.c, 45)); circ(ctx, 6, 13, 4, shade(p.c, 45)); circ(ctx, 4, 2, 3.4, shade(p.c, 60));
    ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fillRect(-12, -14, 5, 30);
  },
  cake(ctx, p, extra) {
    rr(ctx, -40, 8, 80, 26, 6); ctx.fillStyle = shade(p.c, -25); ctx.fill();
    rr(ctx, -32, -14, 64, 24, 6); ctx.fillStyle = p.c; ctx.fill();
    ctx.fillStyle = "#fff3f6";
    for (let i = 0; i < 6; i++) circ(ctx, -26 + i * 10.5, -13, 6, "#fff3f6");
    for (const dx of [-20, 0, 20]) circ(ctx, dx, -22, 6.5, "#c94f4f");
    line(ctx, 0, -28, 3, -36, "#5d8a4f", 2.4);
    if (extra === "cherry") { circ(ctx, 0, -40, 10, "#a81f3d"); circ(ctx, -3, -44, 3.4, "#ffb3c9"); }
    rr(ctx, -48, 34, 96, 7, 3); ctx.fillStyle = "#d9d3c3"; ctx.fill();
  },
  teapot(ctx, p) {
    ctx.beginPath(); ctx.ellipse(0, 4, 27, 21, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    tri(ctx, -24, -2, -42, -16, -20, 12, shade(p.c, -25));
    ctx.beginPath(); ctx.arc(30, 0, 13, -1.2, 1.2); ctx.strokeStyle = shade(p.c, -35); ctx.lineWidth = 6; ctx.stroke();
    rr(ctx, -13, -22, 26, 8, 4); ctx.fillStyle = shade(p.c, -35); ctx.fill();
    circ(ctx, 0, -26, 5, "#ffd27a");
    circ(ctx, -6, 2, 5, "rgba(255,255,255,0.5)"); circ(ctx, 10, 10, 4, "rgba(255,255,255,0.4)");
  },
  cup(ctx, p) {
    rr(ctx, -16, -10, 32, 24, 6); ctx.fillStyle = p.c; ctx.fill();
    ctx.beginPath(); ctx.arc(19, 1, 8, -1.2, 1.2); ctx.strokeStyle = shade(p.c, -45); ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -10, 16, 4.5, 0, 0, Math.PI * 2); ctx.fillStyle = "#6e4a2f"; ctx.fill();
    rr(ctx, -22, 16, 44, 5, 2); ctx.fillStyle = shade(p.c, -30); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-6, -20); ctx.quadraticCurveTo(-11, -28, -6, -36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -20); ctx.quadraticCurveTo(1, -28, 6, -36); ctx.stroke();
  },
  plant(ctx, p, extra) {
    tri(ctx, -17, 34, 17, 34, 12, 6, "#b3603e");
    rr(ctx, -19, 0, 38, 10, 3); ctx.fillStyle = "#c97a4f"; ctx.fill();
    ctx.strokeStyle = p.c; ctx.lineWidth = 4.5; ctx.lineCap = "round";
    const leaves = [[-22, -30], [-10, -44], [2, -50], [14, -42], [24, -26], [-28, -12], [28, -10]];
    for (const [lx, ly] of leaves) {
      ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(lx * 0.5, ly * 0.6, lx, ly); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(lx, ly, 10, 5, Math.atan2(ly, lx), 0, Math.PI * 2);
      ctx.fillStyle = shade(p.c, 24); ctx.fill();
    }
    if (extra === "flower") {
      for (const [fx, fy] of [[-14, -38], [12, -46], [22, -20]]) {
        for (let i = 0; i < 5; i++) {
          const a = (i * Math.PI * 2) / 5;
          circ(ctx, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 5, "#f2a7bb");
        }
        circ(ctx, fx, fy, 4, "#ffd27a");
      }
    }
  },
  tram(ctx, p) {
    rr(ctx, -118, -64, 236, 104, 16); ctx.fillStyle = p.c; ctx.fill();
    rr(ctx, -118, -64, 236, 30, 14); ctx.fillStyle = shade(p.c, -42); ctx.fill();
    rr(ctx, -40, -88, 80, 26, 8); ctx.fillStyle = shade(p.c, -55); ctx.fill();
    line(ctx, -30, -88, 0, -112, "#23233c", 4); line(ctx, 30, -88, 0, -112, "#23233c", 4);
    for (let i = 0; i < 5; i++) {
      rr(ctx, -102 + i * 44, -48, 34, 40, 5); ctx.fillStyle = "#ffe9a8"; ctx.fill();
      circ(ctx, -85 + i * 44, -24, 7, "rgba(90,60,40,0.8)");
    }
    rr(ctx, -102, 2, 204, 10, 4); ctx.fillStyle = "#f2e3c9"; ctx.fill();
    ctx.fillStyle = "#fdf6e3"; ctx.font = "bold 17px Georgia, serif"; ctx.textAlign = "center";
    ctx.fillText("9", 0, -70);
    circ(ctx, -72, 48, 15, "#23233c"); circ(ctx, 72, 48, 15, "#23233c");
    circ(ctx, -72, 48, 6, "#8fa3b8"); circ(ctx, 72, 48, 6, "#8fa3b8");
    circ(ctx, -104, 24, 7, "#ffe9a8"); circ(ctx, 104, 24, 7, "#ffe9a8");
  },
  umbrella(ctx, p) {
    ctx.beginPath(); ctx.arc(0, 6, 42, Math.PI, 0); ctx.closePath(); ctx.fillStyle = p.c; ctx.fill();
    ctx.fillStyle = shade(p.c, 38);
    ctx.beginPath(); ctx.moveTo(0, -36); ctx.arc(0, 6, 42, -Math.PI / 2, -Math.PI / 6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -36); ctx.arc(0, 6, 42, -Math.PI * 0.83, -Math.PI / 2); ctx.closePath(); ctx.fill();
    for (let i = 0; i <= 4; i++) circ(ctx, -42 + i * 21, 7, 5, shade(p.c, -30));
    line(ctx, 0, -40, 0, 30, "#4a3220", 3.5);
    ctx.beginPath(); ctx.arc(6, 30, 7, Math.PI, 0, true); ctx.strokeStyle = "#4a3220"; ctx.lineWidth = 3.5; ctx.stroke();
  },
  person(ctx, p) {
    circ(ctx, 0, -30, 10, "#e8b98a");
    tri(ctx, -13, -34, 13, -34, 0, -48, shade(p.c, -30));
    rr(ctx, -13, -20, 26, 42, 9); ctx.fillStyle = p.c; ctx.fill();
    line(ctx, -6, 22, -8, 44, shade(p.c, -45), 7);
    line(ctx, 6, 22, 9, 44, shade(p.c, -45), 7);
    line(ctx, -12, -12, -24, 8, p.c, 6);
    line(ctx, 12, -12, 20, 4, p.c, 6);
  },
  balloon(ctx, p) {
    ctx.beginPath(); ctx.ellipse(0, -16, 21, 26, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    ctx.beginPath(); ctx.ellipse(-7, -26, 6, 10, -0.4, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.fill();
    tri(ctx, -5, 10, 5, 10, 0, 18, shade(p.c, -40));
    ctx.strokeStyle = "rgba(240,240,255,0.8)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(9, 32, -2, 48); ctx.stroke();
  },
  telescope(ctx, p) {
    ctx.save(); ctx.rotate(-0.62);
    rr(ctx, -58, -13, 116, 26, 12); ctx.fillStyle = p.c; ctx.fill();
    rr(ctx, 34, -16, 30, 32, 8); ctx.fillStyle = shade(p.c, -45); ctx.fill();
    circ(ctx, 64, 0, 11, "#9be7ff");
    rr(ctx, -70, -8, 16, 16, 5); ctx.fillStyle = shade(p.c, -60); ctx.fill();
    ctx.restore();
    line(ctx, 0, 6, -34, 66, "#4a3220", 6);
    line(ctx, 0, 6, 36, 66, "#4a3220", 6);
    line(ctx, 0, 6, 2, 68, "#5d4037", 6);
    circ(ctx, 0, 4, 9, shade(p.c, -55));
  },
  book(ctx, p) {
    rr(ctx, -15, -26, 30, 52, 4); ctx.fillStyle = p.c; ctx.fill();
    ctx.fillStyle = shade(p.c, -45); ctx.fillRect(-15, -26, 7, 52);
    ctx.fillStyle = "#fdf6e3"; ctx.fillRect(9, -22, 4, 44);
    rr(ctx, -4, -16, 14, 18, 2); ctx.fillStyle = "rgba(255,233,168,0.9)"; ctx.fill();
    line(ctx, -4, 10, 10, 10, "rgba(255,255,255,0.75)", 3);
    line(ctx, -4, 17, 7, 17, "rgba(255,255,255,0.6)", 3);
  },
  stall(ctx, p) {
    rr(ctx, -62, -6, 124, 74, 5); ctx.fillStyle = "#5d4037"; ctx.fill();
    rr(ctx, -54, 6, 108, 44, 4); ctx.fillStyle = "#3a2a20"; ctx.fill();
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? "#fdf6e3" : p.c;
      ctx.beginPath();
      ctx.moveTo(-72 + i * 24, -44); ctx.lineTo(-48 + i * 24, -44);
      ctx.lineTo(-44 + i * 24, -8); ctx.lineTo(-68 + i * 24, -8); ctx.closePath(); ctx.fill();
      circ(ctx, -56 + i * 24, -7, 8, i % 2 ? "#fdf6e3" : p.c);
    }
    line(ctx, -62, -44, -62, 68, "#4a3220", 6);
    line(ctx, 62, -44, 62, 68, "#4a3220", 6);
    for (let i = 0; i < 4; i++) circ(ctx, -36 + i * 24, 28, 9, ["#ffd27a", "#ffb3a0", "#b8e6a0", "#9be7ff"][i]);
    rr(ctx, -68, 62, 136, 12, 4); ctx.fillStyle = "#7d5533"; ctx.fill();
  },
  fish(ctx, p) {
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 17, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill();
    tri(ctx, 28, 0, 50, -18, 50, 18, shade(p.c, -35));
    tri(ctx, -4, -14, 12, -28, 16, -10, shade(p.c, -25));
    circ(ctx, -20, -4, 4.5, "#10243a"); circ(ctx, -21.5, -5.5, 1.6, "#fff");
    ctx.strokeStyle = shade(p.c, -55); ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(-10, 0, 12, -1.1, 1.1); ctx.stroke();
    ctx.beginPath(); ctx.arc(6, 0, 12, -1.1, 1.1); ctx.stroke();
    tri(ctx, -2, 8, 12, 20, 14, 6, shade(p.c, 30));
  },
  coral(ctx, p) {
    ctx.strokeStyle = p.c; ctx.lineCap = "round";
    const branches = [[0, 34, 0, -34, 11], [0, 4, -26, -24, 8], [0, -6, 26, -30, 8], [-14, -8, -34, -34, 6], [14, -14, 34, -40, 6], [0, -30, -8, -50, 6]];
    for (const [x1, y1, x2, y2, w] of branches) {
      line(ctx, x1, y1, x2, y2, p.c, w);
      circ(ctx, x2, y2, w * 0.62, shade(p.c, 42));
    }
    ctx.beginPath(); ctx.ellipse(0, 38, 34, 9, 0, 0, Math.PI * 2); ctx.fillStyle = "rgba(13,46,68,0.55)"; ctx.fill();
  },
};

function drawExtra(ctx, extra, p) {
  if (extra === "star") {
    ctx.save(); ctx.translate(0, -46); painters.star(ctx, { c: "#ffd94a" }); ctx.restore();
  } else if (extra === "flower") {
    // handled inside plant painter via extra flag
  } else if (extra === "cherry" && p.kind !== "cake") {
    circ(ctx, 0, -34, 11, "#a81f3d"); circ(ctx, -4, -38, 3.6, "#ffb3c9");
    line(ctx, 0, -44, 8, -54, "#5d8a4f", 2.6);
  }
}

function background(ctx, scene, t) {
  const [a, b, c] = scene.sky;
  const g = ctx.createLinearGradient(0, 0, 0, 500);
  g.addColorStop(0, a); g.addColorStop(0.55, b); g.addColorStop(1, c);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 600, 500);
  const seed = scene.id.length * 977 + scene.name.length * 131;

  if (scene.bg === "harbor" || scene.bg === "greenhouse" || scene.bg === "market") {
    for (const s of seededPoints(seed, 70, 600, 240)) {
      ctx.globalAlpha = s.a * (0.7 + 0.3 * Math.sin(t * 2 + s.x));
      circ(ctx, s.x, s.y, s.r, "#fff6d8");
    }
    ctx.globalAlpha = 1;
  }
  if (scene.bg === "harbor") {
    ctx.fillStyle = "rgba(30,26,64,0.75)";
    ctx.beginPath(); ctx.moveTo(0, 300);
    for (let x = 0; x <= 600; x += 60) ctx.lineTo(x, 268 + Math.sin(x * 0.02) * 22);
    ctx.lineTo(600, 330); ctx.lineTo(0, 330); ctx.closePath(); ctx.fill();
    const wg = ctx.createLinearGradient(0, 330, 0, 500);
    wg.addColorStop(0, "#2e5a7e"); wg.addColorStop(1, scene.ground);
    ctx.fillStyle = wg; ctx.fillRect(0, 330, 600, 170);
    for (const s of seededPoints(seed + 5, 90, 600, 150)) {
      ctx.globalAlpha = 0.16 + s.a * 0.3;
      ctx.fillStyle = s.y < 60 ? "#ffb98a" : "#bfe3ea";
      ctx.fillRect(s.x, 338 + s.y, 12 + s.r * 9, 2.4);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#4a3220"; ctx.fillRect(0, 468, 600, 32);
    ctx.strokeStyle = "rgba(20,12,6,0.6)"; ctx.lineWidth = 2;
    for (let x = 0; x < 600; x += 48) line(ctx, x, 468, x, 500, "rgba(20,12,6,0.6)", 2);
    line(ctx, 0, 484, 600, 484, "rgba(20,12,6,0.45)", 2);
  } else if (scene.bg === "bakery") {
    ctx.fillStyle = "rgba(255,243,214,0.35)";
    for (let x = 0; x < 600; x += 60) ctx.fillRect(x, 0, 28, 380);
    ctx.fillStyle = scene.ground; ctx.fillRect(0, 380, 600, 120);
    ctx.strokeStyle = "rgba(60,36,18,0.5)"; ctx.lineWidth = 2;
    for (let x = -100; x < 700; x += 64) line(ctx, x, 500, x + 60, 380, "rgba(60,36,18,0.5)", 2);
    ctx.beginPath(); ctx.ellipse(300, 458, 210, 34, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#a83e4f"; ctx.fill();
    ctx.beginPath(); ctx.ellipse(300, 458, 178, 26, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#c95a6b"; ctx.fill();
    const cols = ["#c94f4f", "#e0a83e", "#5da86b", "#4a90d9", "#c94f9e"];
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(300, 74, 600, 18);
    ctx.strokeStyle = "rgba(90,60,40,0.7)"; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const tt = i / 11, x = tt * 600, y = 18 + 2 * tt * (1 - tt) * 56;
      tri(ctx, x - 13, y, x + 13, y, x, y + 26, cols[i % cols.length]);
    }
    rr(ctx, 120, 372, 360, 20, 6); ctx.fillStyle = "#7d5533"; ctx.fill();
  } else if (scene.bg === "tram") {
    for (const [x, w, h] of [[0, 110, 300], [120, 90, 340], [390, 100, 330], [500, 100, 290]]) {
      ctx.fillStyle = "rgba(35,42,66,0.8)";
      ctx.fillRect(x, 330 - h, w, h);
      for (const s of seededPoints(seed + x, 26, w - 16, h - 40)) {
        ctx.globalAlpha = 0.5 + s.a * 0.5;
        ctx.fillStyle = "#ffe9a8"; ctx.fillRect(x + 8 + s.x, 350 - h + s.y, 9, 12);
      }
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = scene.ground; ctx.fillRect(0, 392, 600, 108);
    ctx.strokeStyle = "#9fb4c9"; ctx.lineWidth = 4;
    line(ctx, 0, 430, 600, 430, "#9fb4c9", 4); line(ctx, 0, 448, 600, 448, "#9fb4c9", 4);
    for (let x = 10; x < 600; x += 44) line(ctx, x, 424, x - 8, 454, "rgba(20,26,44,0.8)", 5);
    for (const s of seededPoints(seed + 9, 26, 560, 70)) {
      ctx.beginPath(); ctx.ellipse(20 + s.x, 462 + s.y * 0.45, 22 + s.r * 12, 5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(160,200,230,0.28)"; ctx.fill();
    }
    ctx.strokeStyle = "rgba(200,225,245,0.5)"; ctx.lineWidth = 1.6;
    for (const s of seededPoints(seed + 21, 110, 620, 500)) {
      const y = (s.y + t * 260) % 500;
      line(ctx, s.x, y, s.x - 5, y + 15, "rgba(200,225,245,0.5)", 1.6);
    }
  } else if (scene.bg === "greenhouse") {
    ctx.strokeStyle = "rgba(170,220,235,0.4)"; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.arc(300, 470, 150 + i * 82, Math.PI, 0); ctx.stroke();
    }
    for (let i = -3; i <= 3; i++) line(ctx, 300, 470, 300 + i * 105, 24, "rgba(170,220,235,0.28)", 2.4);
    ctx.fillStyle = "rgba(20,64,52,0.88)"; ctx.fillRect(0, 404, 600, 96);
    ctx.strokeStyle = "rgba(140,220,190,0.3)"; ctx.lineWidth = 2;
    for (let x = 0; x < 600; x += 60) line(ctx, x, 404, x - 26, 500, "rgba(140,220,190,0.3)", 2);
    line(ctx, 0, 448, 600, 448, "rgba(140,220,190,0.3)", 2);
    for (const s of seededPoints(seed + 3, 34, 600, 180)) {
      ctx.strokeStyle = "rgba(70,150,95,0.75)"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(s.x, 0); ctx.quadraticCurveTo(s.x + 8, s.y * 0.6, s.x - 4, s.y); ctx.stroke();
      circ(ctx, s.x - 4, s.y, 4.5, "rgba(93,168,107,0.9)");
    }
  } else if (scene.bg === "market") {
    for (const [x, w, h] of [[0, 130, 330], [140, 110, 280], [350, 110, 300], [470, 130, 340]]) {
      ctx.fillStyle = "rgba(24,16,48,0.85)";
      ctx.fillRect(x, 400 - h, w, h);
      for (const s of seededPoints(seed + x, 16, w - 18, h - 60)) {
        ctx.globalAlpha = 0.45 + s.a * 0.5;
        ctx.fillStyle = "#ffd9a0"; ctx.fillRect(x + 9 + s.x, 420 - h + s.y, 10, 13);
      }
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = scene.ground; ctx.fillRect(0, 404, 600, 96);
    for (const s of seededPoints(seed + 7, 60, 600, 84)) {
      ctx.beginPath(); ctx.ellipse(s.x, 412 + s.y, 20 + s.r * 10, 7, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(190,170,220,0.16)"; ctx.fill();
    }
    for (const yy of [64, 190]) {
      ctx.beginPath(); ctx.moveTo(0, yy); ctx.quadraticCurveTo(300, yy + 58, 600, yy);
      ctx.strokeStyle = "rgba(255,220,170,0.35)"; ctx.lineWidth = 2; ctx.stroke();
      for (let i = 0; i < 13; i++) {
        const tt = i / 12, x = tt * 600, y = yy + 2 * tt * (1 - tt) * 58;
        circ(ctx, x, y + 7, 4.6, ["#ffd27a", "#ffb3a0", "#9be7ff"][i % 3]);
      }
    }
  } else if (scene.bg === "reef") {
    for (let i = 0; i < 5; i++) {
      const x = 40 + i * 125 + Math.sin(t * 0.6 + i) * 8;
      const g = ctx.createLinearGradient(x, 0, x + 60, 500);
      g.addColorStop(0, "rgba(190,240,255,0.20)"); g.addColorStop(1, "rgba(190,240,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 52, 0); ctx.lineTo(x + 120, 500); ctx.lineTo(x + 30, 500); ctx.closePath(); ctx.fill();
    }
    for (const s of seededPoints(seed + 11, 70, 600, 480)) {
      const y = 500 - ((s.y + t * 26 * (0.5 + s.r * 0.4)) % 500);
      ctx.beginPath(); ctx.arc(s.x, y, 2 + s.r * 2.6, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(210,245,255,0.65)"; ctx.lineWidth = 1.6; ctx.stroke();
      circ(ctx, s.x - 2, y - 2, 1.4, "rgba(255,255,255,0.8)");
    }
    ctx.fillStyle = "#c9b183";
    ctx.beginPath(); ctx.moveTo(0, 468);
    for (let x = 0; x <= 600; x += 60) ctx.lineTo(x, 458 + Math.sin(x * 0.03) * 9);
    ctx.lineTo(600, 500); ctx.lineTo(0, 500); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(20,60,80,0.8)";
    for (const [x, w] of [[-10, 120], [470, 150], [210, 90]]) {
      ctx.beginPath(); ctx.ellipse(x + w / 2, 492, w / 2, 30, 0, Math.PI, 0); ctx.fill();
    }
  }
  // soft vignette so panels read as paintings
  const v = ctx.createRadialGradient(300, 250, 210, 300, 250, 430);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(8,6,24,0.30)");
  ctx.fillStyle = v; ctx.fillRect(0, 0, 600, 500);
}

export function drawScene(ctx, scene, side, t) {
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, 600, 500); ctx.clip();
  background(ctx, scene, t);
  const byTarget = new Map(scene.diffs.map((d) => [d.target, d]));
  for (const prop of scene.props) {
    let p = { ...prop };
    let extra = null;
    if (side === "right" && byTarget.has(prop.id)) {
      const d = byTarget.get(prop.id);
      if (d.change === "hide") continue;
      if (d.change === "recolor") p.c = d.color;
      if (d.change === "move") { p.x += d.dx; p.y += d.dy; }
      if (d.change === "flip") p.flip = !p.flip;
      if (d.change === "grow") p.s *= d.grow;
      if (d.change === "extra") extra = d.extra;
    }
    const painter = painters[p.kind];
    if (!painter) continue;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale((p.flip ? -1 : 1) * p.s, p.s);
    painter(ctx, p, extra);
    if (extra) drawExtra(ctx, extra, p);
    ctx.restore();
  }
  ctx.restore();
}
