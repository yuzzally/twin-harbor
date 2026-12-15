# twin-harbor

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuzzally/twin-harbor/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yuzzally/twin-harbor/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

TWIN HARBOR is an original spot-the-difference game for make.fun's `best-spot-the-difference-game-20261215-0400` bounty ($100). Six painted places are each shown twice, side by side: the original and its twin, which hides small changes. A lantern harbour at dusk, a clockwork bakery, a rainy tram street, a greenhouse observatory, a night market alley and a coral reef library hold 54 differences between them, from a missing pier cat and a recoloured tram to a ringed planet that changes colour and a diving-helmet cat with a new star. Every find is ringed in gold on both pictures at once, and the big counter at the top always says how many are left.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static server). No network, no build step, no files beyond `game/`.

- **Click either picture** where you spot a difference. A gold marker and a green tick land on both panels, the counter drops, and the found list at the bottom names what you caught.
- **Arrows / WASD + Enter** steer a mirrored crosshair that shows on both pictures at once, for keyboard-only hunting.
- **Hold Shift** for a magnifier lens that zooms the twin picture under your mouse.
- **H** spends one of three hints per scene: a pulsing ring circles a remaining difference for a few seconds, at a 40-point cost.
- Wrong guesses cost **5 seconds** and break your combo. Finds in a row pay more (100, then +25 per combo step), leftover time pays a bonus, and clean hunts earn up to **3 stars** per scene.
- Scenes unlock in order (keys **1-6** or the tabs), **R** restarts a scene, **M** mutes. Difficulty rises from 8 differences to 10, with smaller, sneakier changes.

## The scenes

- **Lantern Harbor** (8): crescent moon, boat sails, pier cat, roof flag, gulls, lamp, buoy, crate star.
- **Clockwork Bakery** (8): clock second hand, loaves, jam jars, cake cherry, flipped cat, lanterns, teacups, flowers.
- **Rainy Tram Street** (9): tram colour, umbrellas, balloon, street clock, wet cat, lamps, signs.
- **Greenhouse Observatory** (9): ringed planet, flipped telescope, fern flowers, lanterns, cats, stars, atlases.
- **Night Market Alley** (10): stall awnings, big lantern, jars, dumpling tray, balloons, signs, moon, crates.
- **Coral Reef Library** (10): fish colours, vanished fish, books, coral, sea lanterns, starfish.

All art is drawn in canvas code from one shared prop list per scene, so the twin is near-identical by construction and every difference is fair. Sound is WebAudio-synthesised harbour bells. No image or sound files.

## Run it

```sh
node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `vendor/makefun-game.ts` (unchanged). Set `MAKEFUN_OUTPUT_DIR` to choose where it writes.

## Files

- `game/index.html` + `game/src/` — the game, plain ES modules, no library: `config` (six scenes, props, 54 differences), `scenes` (canvas painters for every prop and backdrop), `state` (timer, combo, hints, stars, unlocks), `render` (twin panels, gold markers, remaining counter, found list, magnifier), `input` (mouse + mirrored keyboard crosshair), `audio` (synth bells), `random` (seeded stars, rain, bubbles), `shots` (deterministic screenshot staging), `main` (boot + loop)
- `screenshots/` — 4 real renders of the game (cover: harbour hunt with 3 gold markers and 5 left; rainy tram with hint ring and magnifier; night market at 7 of 10; greenhouse observatory at 6 of 9)
- `main.ts` — the hand-in program
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?ref=fsk7668w&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
