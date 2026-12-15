// Deterministic screenshot staging (?shot=cover|tram|market|greenhouse).
// Each stage puts the real game into a mid-hunt state: markers on the
// differences already found, several still unfound, counter showing.
export function stageShot(game, name) {
  if (!name) return false;
  game.unlocked = 6;
  const find = (indices) => {
    for (const i of indices) {
      game.found.add(i);
      game.combo += 1;
      const gained = 100 + (game.combo - 1) * 25;
      game.sceneScore += gained;
      game.totalScore += gained;
    }
  };
  if (name === "cover") {
    game.startScene(0);
    find([1, 3, 5]); // boat sail, roof flag, pier lamp: 5 still hidden
    game.timeLeft = 164;
    game.cursor = { x: 392, y: 74 };
    game.pop = { x: 300, y: 356, t: 0.25, label: "+150  Pier lamp" };
    game.say("Pier lamp found. 5 to go.");
  } else if (name === "tram") {
    game.startScene(2);
    game.stars[0] = 3; game.stars[1] = 2;
    find([0, 1, 3, 5]);
    game.timeLeft = 142;
    game.hintsLeft = 2;
    game.hintTarget = 4; game.hintT = 2.4; // pulsing ring on the wet cat
    game.cursor = { x: 356, y: 452 };
    game.magnifier = true;
    game.mouse = { x: 652 + 420, y: 104 + 196, panel: "right" };
    game.say("Hint: watch the pulsing ring. -40 points.");
  } else if (name === "market") {
    game.startScene(4);
    game.stars[0] = 3; game.stars[1] = 3; game.stars[2] = 2; game.stars[3] = 2;
    find([0, 1, 3, 4, 6, 7, 9]);
    game.timeLeft = 96;
    game.cursor = { x: 118, y: 432 };
    game.pop = { x: 300, y: 452, t: 0.2, label: "+250  Ground lamp" };
    game.say("Ground lamp found. 3 to go.");
  } else if (name === "greenhouse") {
    game.startScene(3);
    game.stars[0] = 3; game.stars[1] = 3; game.stars[2] = 2;
    find([0, 1, 2, 4, 6, 8]);
    game.timeLeft = 118;
    game.cursor = { x: 300, y: 118 };
    game.pop = { x: 316, y: 456, t: 0.2, label: "+225  Purple jar" };
    game.say("Purple jar found. 3 to go.");
  } else {
    return false;
  }
  return true;
}
