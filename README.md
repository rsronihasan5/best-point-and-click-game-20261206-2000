# The Clockmaker's Last Key

[![Make.fun competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/rsronihasan5/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/rsronihasan5/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete, original point and click game, built for [make.fun](https://make.fun/r/p48a8h6x) — "Make the best point and click game" (best-point-and-click-game-20261206-2000). It plays offline in a desktop browser from static files, with no network request.

## The story

The Great Clock stopped at 11:47 PM. If it does not chime at midnight, the festival lanterns will never light — and Marlow, the clockmaker, will lose the shop his grandfather built.

You are Pip, his apprentice. Oil the stuck desk drawer and find the brass winding key. Read Marlow's notebook to crack the toolbox code. Lift the rug for the missing cog. Wind the clock, straighten its bent pin, repair the gearworks, fish the bell's clapper out of the fountain with a magnet, and pull the rope when midnight comes.

Marlow remembers everything you do — his advice changes as you work. Tick the cat knows where things are hidden, and tells no one. Three brass gears are hidden around the town for the thorough.

## How to play

Open `game/index.html` in a desktop browser, or serve `game/` with any static server. Click to walk; click a person or object to talk, look, take, or use it. Click an inventory slot to hold an item, then click a hotspot to use it there.

- **Mouse:** click to walk and to use things. The cursor always says what will answer back.
- **Keyboard:** `H` hint (−25 points), `M` sound on/off, `Tab` cycle hotspots, `Enter`/`Space` advance dialogue, `Esc` put an item down.

## Scoring

| What | Points |
|---|---|
| Each puzzle solved (8 in the chain) | +100 |
| Each hidden brass gear (3) | +50 |
| Midnight chime | +200 |
| Swift hands bonus (finish fast) | up to +120 |
| Hint taken | −25 |
| Wrong try | −5 |

## Structure

The game's own source is split into one-job files under `game/src/`:

- `main.js` — loop, walking, actions
- `state.js` — flags, inventory, score state
- `content.js` — every word: dialogue, descriptions, hints
- `scenes.js` — the three rooms and their hotspots
- `paint.js` — the painted backgrounds (canvas primitives, no image files)
- `character.js` — Pip, Marlow, Tick, and the dialogue portraits
- `render.js` — one frame: scene, people, hotspots, dialogue, inventory
- `input.js` — mouse, keyboard, and the talking cursor
- `dialogue.js` — dialogue queue and typewriter
- `puzzles.js` — the puzzle chain: one right tool per job, with story reasons for the wrong ones
- `inventory.js` — the inventory strip
- `audio.js` — WebAudio sounds (no audio files)
- `hints.js` — the next hint for where you are stuck
- `score.js` — the score and its breakdown
- `shots.js` — deterministic demo states for the screenshots
- `rng.js` — the seeded generator behind the painted scenes

`main.ts` at the repository root hands the game in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts` (the kit's copy, unchanged). `screenshots/` holds four real renders of the game's own code in a browser.
