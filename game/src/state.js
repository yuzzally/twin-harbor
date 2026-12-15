// Game rules for TWIN HARBOR: six scenes, a countdown per scene, combo
// scoring, three hints per scene, a magnifier, and stars for clean hunts.
import { SCENES, SCORE } from "./config.js";
import { audio } from "./audio.js";

export class Game {
  constructor() {
    this.screen = "title"; // title | play | clear | failed | done
    this.sceneIndex = 0;
    this.unlocked = 1;
    this.totalScore = 0;
    this.stars = SCENES.map(() => 0);
    this.bestCombo = 0;
    this.cursor = { x: 300, y: 250 }; // panel-space keyboard cursor
    this.mouse = { x: -999, y: -999, panel: null };
    this.magnifier = false;
    this.message = "";
    this.messageT = 0;
    this.resetScene(0);
  }

  get scene() { return SCENES[this.sceneIndex]; }
  get remaining() { return this.scene.diffs.length - this.found.size; }

  resetScene(index) {
    this.sceneIndex = index;
    this.found = new Set();
    this.timeLeft = this.scene.time;
    this.hintsLeft = 3;
    this.hintTarget = null;
    this.hintT = 0;
    this.misses = 0;
    this.combo = 0;
    this.sceneScore = 0;
    this.marks = []; // transient miss marks {x,y,t}
    this.pop = null; // last find {x,y,t,label}
    this.elapsed = 0;
  }

  startCampaign() {
    this.totalScore = 0;
    this.stars = SCENES.map(() => 0);
    this.unlocked = 1;
    this.bestCombo = 0;
    this.resetScene(0);
    this.screen = "play";
    this.say(`${this.scene.name}: find ${this.scene.diffs.length} differences`);
  }

  startScene(index) {
    if (index >= this.unlocked) { this.say("Clear the earlier scene to unlock this one"); return false; }
    this.resetScene(index);
    this.screen = "play";
    this.say(`${this.scene.name}: find ${this.scene.diffs.length} differences`);
    return true;
  }

  say(text) { this.message = text; this.messageT = 3.2; }

  update(dt) {
    if (this.messageT > 0) this.messageT -= dt;
    if (this.hintT > 0) this.hintT -= dt;
    this.marks = this.marks.filter((m) => (m.t += dt) < 0.9);
    if (this.pop) { this.pop.t += dt; if (this.pop.t > 1.6) this.pop = null; }
    if (this.screen !== "play") return;
    this.elapsed += dt;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.screen = "failed";
      audio.fail();
      this.say("Time is up. The tide took the differences.");
    }
  }

  // x,y in panel space (either panel maps to the same coordinates).
  guess(x, y) {
    if (this.screen !== "play") return null;
    const hit = this.scene.diffs.findIndex((d, i) =>
      !this.found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r + 8);
    if (hit >= 0) {
      this.found.add(hit);
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const gained = SCORE.find + (this.combo - 1) * SCORE.comboStep;
      this.sceneScore += gained;
      this.totalScore += gained;
      const d = this.scene.diffs[hit];
      this.pop = { x: d.x, y: d.y, t: 0, label: `+${gained}  ${d.label}` };
      if (this.hintTarget === hit) { this.hintTarget = null; this.hintT = 0; }
      audio.found(this.combo);
      if (this.remaining === 0) this.clearScene();
      else this.say(`${d.label} found. ${this.remaining} to go.`);
      return { hit, gained };
    }
    // Clicking an already-found difference is not a miss.
    const already = this.scene.diffs.some((d, i) =>
      this.found.has(i) && Math.hypot(d.x - x, d.y - y) <= d.r + 8);
    if (already) { this.say("Already found that one."); return { already: true }; }
    this.misses += 1;
    this.combo = 0;
    this.timeLeft = Math.max(0, this.timeLeft - SCORE.missSeconds);
    this.marks.push({ x, y, t: 0 });
    audio.miss();
    this.say(`Not there. -${SCORE.missSeconds} seconds.`);
    if (this.timeLeft <= 0) { this.screen = "failed"; audio.fail(); }
    return { miss: true };
  }

  hint() {
    if (this.screen !== "play") return false;
    if (this.hintsLeft <= 0) { this.say("No hints left in this scene."); return false; }
    const open = this.scene.diffs.map((d, i) => i).filter((i) => !this.found.has(i));
    if (!open.length) return false;
    this.hintTarget = open[Math.floor(Math.random() * open.length)];
    this.hintT = 2.6;
    this.hintsLeft -= 1;
    this.combo = 0;
    const cost = Math.min(SCORE.hintCost, this.sceneScore);
    this.sceneScore -= cost;
    this.totalScore -= cost;
    audio.hint();
    this.say(`Hint: watch the pulsing ring. -${cost} points.`);
    return true;
  }

  clearScene() {
    const bonus = Math.round(this.timeLeft) * SCORE.timeBonusPerSec;
    this.sceneScore += bonus;
    this.totalScore += bonus;
    this.timeBonus = bonus;
    const clean = this.misses === 0 && this.hintsLeft === 3;
    const stars = clean ? 3 : this.misses <= 3 ? 2 : 1;
    this.stars[this.sceneIndex] = Math.max(this.stars[this.sceneIndex], stars);
    this.unlocked = Math.max(this.unlocked, Math.min(SCENES.length, this.sceneIndex + 2));
    this.screen = this.sceneIndex === SCENES.length - 1 ? "done" : "clear";
    audio.clear();
    this.say(`Scene clear. Time bonus +${bonus}.`);
  }

  nextScene() {
    if (this.sceneIndex + 1 < SCENES.length) this.startScene(this.sceneIndex + 1);
  }

  summary() {
    return {
      screen: this.screen, scene: this.scene.id, sceneIndex: this.sceneIndex,
      found: this.found.size, remaining: this.remaining, total: this.scene.diffs.length,
      score: this.totalScore, sceneScore: this.sceneScore, misses: this.misses,
      hintsLeft: this.hintsLeft, timeLeft: Math.round(this.timeLeft),
      unlocked: this.unlocked, stars: [...this.stars], combo: this.combo,
    };
  }
}
