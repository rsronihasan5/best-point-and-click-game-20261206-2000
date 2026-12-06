// puzzles.js — one job: what happens when Pip touches a hotspot, with or without an item.
// Puzzles are solved from the story, never by combining everything with everything:
// each step has one right tool, and the game says why the wrong ones fail.
import { DESCRIPTIONS, MARLOW_LINES, TICK_LINES, USE_FAILS, WIN } from './content.js';
import { say } from './dialogue.js';
import { giveItem, takeItem, hasItem, setFlag } from './state.js';
import { puzzleScore, gearScore, wrongPenalty, winBonus } from './score.js';
import { playPickup, playSuccess, playThud, playChime, playMeow } from './audio.js';

function wrongUse(state, text) {
  state.wrongUses += 1;
  wrongPenalty(state);
  say(state, 'Pip', text || USE_FAILS.default);
  playThud(state.muted);
}

function toast(state, text) {
  state.message = text;
  state.messageUntil = state.elapsedSec + 3;
}

export function marlowLine(state) {
  const f = state.flags;
  if (!f.talkedMarlow) return MARLOW_LINES.first;
  if (f.bellFixed) return MARLOW_LINES.afterBell;
  if (f.gearsTurn) return MARLOW_LINES.afterFixed;
  if (f.clockWound) return MARLOW_LINES.afterWound;
  if (f.hasKey) return MARLOW_LINES.afterKey;
  if (f.drawerOiled) return MARLOW_LINES.afterOil;
  return MARLOW_LINES.idle;
}

export function onHotspot(state, hotspot) {
  const f = state.flags;
  const id = hotspot.id;
  switch (id) {
    case 'marlow': {
      say(state, 'Marlow', marlowLine(state));
      if (!f.talkedMarlow) setFlag(state, 'talkedMarlow');
      return;
    }
    case 'cat': {
      if (!f.catPetted) {
        setFlag(state, 'catPetted');
        say(state, 'Tick', TICK_LINES.first);
        playMeow(state.muted);
      } else if (!f.hasClapper) {
        say(state, 'Tick', TICK_LINES.petted);
        playMeow(state.muted);
      } else {
        say(state, 'Tick', TICK_LINES.idle);
      }
      return;
    }
    case 'drawer': {
      if (!f.drawerOiled) { say(state, 'Pip', DESCRIPTIONS.drawerStuck); return; }
      if (!f.drawerOpen) {
        setFlag(state, 'drawerOpen');
        say(state, 'Pip', DESCRIPTIONS.drawerOiled);
        playSuccess(state.muted);
        return;
      }
      if (!f.hasKey) {
        setFlag(state, 'hasKey');
        giveItem(state, 'brass-key');
        puzzleScore(state, 'the drawer opened');
        say(state, 'Pip', 'The brass winding key! Heavy, warm, older than me. Marlow will want to see this.');
        playPickup(state.muted);
        return;
      }
      say(state, 'Pip', DESCRIPTIONS.drawerEmpty);
      return;
    }
    case 'shelf': {
      if (!f.hasOil) {
        setFlag(state, 'hasOil');
        giveItem(state, 'oil-can');
        say(state, 'Pip', 'An oil can, full to the brim. Marlow’s drawer won’t know what hit it.');
        playPickup(state.muted);
        return;
      }
      say(state, 'Pip', DESCRIPTIONS.shelfEmpty);
      return;
    }
    case 'notebook': {
      if (!f.readNotebook) {
        setFlag(state, 'readNotebook');
        setFlag(state, 'codeKnown');
        say(state, 'Pip', DESCRIPTIONS.notebook);
        playSuccess(state.muted);
        return;
      }
      say(state, 'Pip', DESCRIPTIONS.notebookRead);
      return;
    }
    case 'toolbox': {
      if (f.toolboxOpen) { say(state, 'Pip', DESCRIPTIONS.toolboxOpen); return; }
      if (!f.codeKnown) { say(state, 'Pip', DESCRIPTIONS.toolboxLockedNoCode); return; }
      setFlag(state, 'toolboxOpen');
      setFlag(state, 'hasHammer');
      setFlag(state, 'hasMagnet');
      giveItem(state, 'hammer');
      giveItem(state, 'magnet');
      puzzleScore(state, 'the toolbox opened');
      say(state, 'Pip', 'One-eight-nine-four. The lock clicks open — a small hammer and a horseshoe magnet, each in its own felt slot.');
      playSuccess(state.muted);
      return;
    }
    case 'rug': {
      if (!f.rugMoved) {
        setFlag(state, 'rugMoved');
        puzzleScore(state, 'the rug lifted');
        say(state, 'Pip', DESCRIPTIONS.rugMoved);
        playThud(state.muted);
        return;
      }
      if (!f.hasCog) {
        setFlag(state, 'hasCog');
        giveItem(state, 'cog');
        say(state, 'Pip', 'A brass cog with one bent tooth, wrapped in oilcloth. This belongs in the tower gearworks.');
        playPickup(state.muted);
        return;
      }
      say(state, 'Pip', 'Only dust and a loose floorboard now.');
      return;
    }
    case 'bookshelf': {
      if (!f.gearShelf) {
        setFlag(state, 'gearShelf');
        giveItem(state, 'gear');
        gearScore(state);
        say(state, 'Pip', 'Behind the third book — a brass gear! Marlow collects them. That’s one of three.');
        playPickup(state.muted);
        return;
      }
      say(state, 'Pip', DESCRIPTIONS.bookshelf);
      return;
    }
    case 'window': say(state, 'Pip', DESCRIPTIONS.window); return;
    case 'clockFace': {
      if (!f.clockWound) { say(state, 'Pip', DESCRIPTIONS.clockStuck); return; }
      if (!f.pinFixed) { say(state, 'Pip', DESCRIPTIONS.clockWound); return; }
      say(state, 'Pip', DESCRIPTIONS.clockFixed);
      return;
    }
    case 'gearworks': {
      if (!f.gearsTurn) { say(state, 'Pip', DESCRIPTIONS.gearworks); return; }
      say(state, 'Pip', DESCRIPTIONS.gearworksFixed);
      return;
    }
    case 'bell': {
      if (!f.bellFixed) { say(state, 'Pip', DESCRIPTIONS.bellNoClapper); return; }
      say(state, 'Pip', DESCRIPTIONS.bellFixed);
      return;
    }
    case 'bellRope': {
      if (!f.bellFixed) { say(state, 'Pip', 'The rope hangs limp. The bell has no clapper — pulling it would only ring the air.'); return; }
      if (!f.rung) {
        setFlag(state, 'rung');
        state.screen = 'win';
        state.clockMinutes = 0;
        winBonus(state);
        playChime(state.muted);
        return;
      }
      say(state, 'Pip', 'The bell still hums from the last strike. Midnight, rung true.');
      return;
    }
    case 'pendulum': say(state, 'Pip', DESCRIPTIONS.pendulum); return;
    case 'windowsill': {
      if (!f.gearSill) {
        setFlag(state, 'gearSill');
        giveItem(state, 'gear');
        gearScore(state);
        say(state, 'Pip', 'A brass gear on the windowsill, left by some forgetful clockmaker. That’s two of three.');
        playPickup(state.muted);
        return;
      }
      say(state, 'Pip', 'Dust, a dead fly, and a view of the whole sleeping town.');
      return;
    }
    case 'fountain': {
      if (f.hasClapper) { say(state, 'Pip', 'The fountain ripples, pleased with itself. Nothing glints now.'); return; }
      say(state, 'Pip', DESCRIPTIONS.fountain);
      return;
    }
    case 'lantern': {
      if (f.lanternLit) { say(state, 'Pip', DESCRIPTIONS.lanternLit); return; }
      if (state.screen === 'win') { setFlag(state, 'lanternLit'); say(state, 'Pip', DESCRIPTIONS.lanternLit); return; }
      say(state, 'Pip', DESCRIPTIONS.lantern);
      return;
    }
    case 'bench': {
      if (!f.gearBench) {
        setFlag(state, 'gearBench');
        giveItem(state, 'gear');
        gearScore(state);
        say(state, 'Pip', 'Under the bench, in the dust — a brass gear! That’s three of three. Marlow will be delighted.');
        playPickup(state.muted);
        return;
      }
      say(state, 'Pip', DESCRIPTIONS.bench);
      return;
    }
    case 'doorTower': changeScene(state, 'tower'); return;
    case 'doorWorkshop': changeScene(state, 'workshop'); return;
    case 'doorCourtyard': changeScene(state, 'courtyard'); return;
    default: say(state, 'Pip', 'Nothing here but dust and moonlight.');
  }
}

export function onUseItem(state, itemId, hotspot) {
  const f = state.flags;
  const id = hotspot.id;
  const done = (label) => { puzzleScore(state, label); playSuccess(state.muted); };
  // The one right tool for each job; everything else gets a story reason to fail.
  if (itemId === 'oil-can' && id === 'drawer' && !f.drawerOiled) {
    setFlag(state, 'drawerOiled');
    done('the drawer oiled');
    say(state, 'Pip', 'A drop of oil on each hinge… and the drawer sighs open. There it is — the brass key!');
    return;
  }
  if (itemId === 'oil-can' && id === 'drawer') { say(state, 'Pip', 'The drawer is already oiled and open.'); return; }
  if (itemId === 'brass-key' && id === 'clockFace' && !f.clockWound) {
    setFlag(state, 'clockWound');
    state.clockMinutes = 55;
    done('the clock wound');
    say(state, 'Pip', 'The key turns — click, click, CLICK — and the Great Clock shudders awake. But the minute hand judders and sticks at 11:55. The pin is bent.');
    return;
  }
  if (itemId === 'brass-key' && id === 'clockFace') { say(state, 'Pip', 'The clock is already wound. The key has done its work.'); return; }
  if (itemId === 'hammer' && id === 'clockFace' && f.clockWound && !f.pinFixed) {
    setFlag(state, 'pinFixed');
    state.clockMinutes = 58;
    done('the pin straightened');
    say(state, 'Pip', 'Tap… tap… the bent pin straightens, and the minute hand sweeps free. The clock ticks true toward midnight.');
    return;
  }
  if (itemId === 'hammer' && id === 'clockFace') { say(state, 'Pip', 'The pin is straight already. No need to hit a working clock.'); return; }
  if (itemId === 'cog' && id === 'gearworks' && !f.gearsTurn) {
    setFlag(state, 'gearsTurn');
    takeItem(state, 'cog');
    done('the gears repaired');
    say(state, 'Pip', 'The cog slots home with a sound like a key finding its lock. Every wheel turns, carrying the next.');
    return;
  }
  if (itemId === 'magnet' && id === 'fountain' && !f.hasClapper) {
    setFlag(state, 'hasClapper');
    giveItem(state, 'clapper');
    done('the clapper fished out');
    say(state, 'Pip', DESCRIPTIONS.fountainMagnet);
    return;
  }
  if (itemId === 'clapper' && id === 'bell' && !f.bellFixed) {
    setFlag(state, 'bellFixed');
    takeItem(state, 'clapper');
    done('the bell made whole');
    say(state, 'Pip', 'The clapper seats into the bell with a deep, satisfied thunk. One pull of the rope, and midnight will sing.');
    return;
  }
  if (itemId === 'oil-can') { wrongUse(state, USE_FAILS.oilWrong); return; }
  if (itemId === 'hammer') { wrongUse(state, USE_FAILS.hammerWrong); return; }
  if (itemId === 'brass-key') { wrongUse(state, USE_FAILS.wrongKey); return; }
  wrongUse(state);
}

export function changeScene(state, next) {
  state.scene = next;
  state.player.x = next === 'workshop' ? 1150 : next === 'tower' ? 120 : 1140;
  state.player.targetX = null;
  state.player.walking = false;
  state.selectedItem = null;
  state.hover = null;
  playThud(state.muted);
  toast(state, next === 'workshop' ? 'Marlow’s Workshop' : next === 'tower' ? 'The Clock Tower' : 'The Courtyard');
}

export function winMarlowLine() {
  return WIN.marlow;
}
