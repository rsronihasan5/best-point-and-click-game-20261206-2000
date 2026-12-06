// shots.js — one job: deterministic demo states for the maker's screenshots.
// ?shot=1..4 sets the game up exactly as a player would reach it, using the game's own
// state and render code, so each screenshot is a real render of the game itself.
import { say } from './dialogue.js';
import { MARLOW_LINES, TICK_LINES, DESCRIPTIONS } from './content.js';

export function applyShot(state, n) {
  state.screen = 'play';
  state.dialogue = null;
  state.dialogueQueue = [];
  state.selectedItem = null;
  const f = state.flags;
  if (n === 1) {
    // Cover: the workshop, Marlow talking, oil can + brass key in the pockets.
    state.scene = 'workshop';
    state.player.x = 560; state.player.y = 600; state.player.facing = 1;
    state.inventory = ['oil-can', 'brass-key'];
    f.talkedMarlow = true; f.hasOil = true; f.drawerOiled = true; f.drawerOpen = true; f.hasKey = true;
    state.hover = { id: 'drawer', x: 250, y: 430, w: 180, h: 110, verb: 'use', label: 'Desk drawer', standX: 340 };
    say(state, 'Marlow', MARLOW_LINES.afterKey);
  } else if (n === 2) {
    // The tower: the Great Clock wound, the pin still bent, hammer + cog + magnet held.
    state.scene = 'tower';
    state.player.x = 640; state.player.y = 600; state.player.facing = -1;
    state.inventory = ['hammer', 'cog', 'magnet'];
    f.talkedMarlow = true; f.hasOil = true; f.drawerOiled = true; f.drawerOpen = true; f.hasKey = true;
    f.readNotebook = true; f.codeKnown = true; f.toolboxOpen = true; f.hasHammer = true; f.hasMagnet = true;
    f.rugMoved = true; f.hasCog = true; f.clockWound = true;
    state.clockMinutes = 55;
    state.hover = { id: 'clockFace', x: 500, y: 90, w: 280, h: 280, verb: 'use', label: 'The Great Clock', standX: 640 };
    say(state, 'Pip', DESCRIPTIONS.clockWound);
  } else if (n === 3) {
    // The courtyard at night: Tick the cat, the fountain, clapper + key in the pockets.
    state.scene = 'courtyard';
    state.player.x = 700; state.player.y = 600; state.player.facing = -1;
    state.inventory = ['clapper', 'brass-key'];
    f.talkedMarlow = true; f.hasOil = true; f.drawerOiled = true; f.drawerOpen = true; f.hasKey = true;
    f.readNotebook = true; f.codeKnown = true; f.toolboxOpen = true; f.hasHammer = true; f.hasMagnet = true;
    f.rugMoved = true; f.hasCog = true; f.clockWound = true; f.pinFixed = true; f.gearsTurn = true;
    f.catPetted = true; f.hasClapper = true;
    state.clockMinutes = 58;
    state.hover = { id: 'fountain', x: 500, y: 360, w: 280, h: 180, verb: 'use', label: 'The old fountain', standX: 640 };
    say(state, 'Tick', TICK_LINES.petted);
  } else if (n === 4) {
    // Midnight: the win screen, lanterns lit, the score breakdown on show.
    state.scene = 'tower';
    state.player.x = 1040; state.player.y = 600; state.player.facing = 1;
    state.inventory = ['brass-key', 'hammer', 'magnet'];
    Object.keys(f).forEach((k) => { f[k] = true; });
    f.lanternLit = true;
    state.clockMinutes = 0;
    state.screen = 'win';
    state.score = 1250;
    state.scoreLines = [
      { label: 'Puzzle solved: the drawer oiled', points: 100 },
      { label: 'Puzzle solved: the toolbox opened', points: 100 },
      { label: 'Puzzle solved: the rug lifted', points: 100 },
      { label: 'Puzzle solved: the clock wound', points: 100 },
      { label: 'Puzzle solved: the pin straightened', points: 100 },
      { label: 'Puzzle solved: the gears repaired', points: 100 },
      { label: 'Puzzle solved: the clapper fished out', points: 100 },
      { label: 'Puzzle solved: the bell made whole', points: 100 },
      { label: 'Hidden brass gear', points: 50 },
      { label: 'Hidden brass gear', points: 50 },
      { label: 'Hidden brass gear', points: 50 },
      { label: 'Midnight chime', points: 200 },
      { label: 'Swift hands bonus', points: 100 },
    ];
  }
}
