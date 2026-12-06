// state.js — one job: the game's mutable state, flags, inventory and score.
export const SCENES = ['workshop', 'tower', 'courtyard'];

export function createState() {
  return {
    screen: 'title', // 'title' | 'play' | 'win'
    scene: 'workshop',
    player: { x: 640, y: 560, targetX: null, facing: 1, walking: false, bob: 0 },
    inventory: [], // item ids, in pickup order
    selectedItem: null, // item id the player is holding to use, or null
    flags: {
      talkedMarlow: false,
      hasOil: false,
      drawerOiled: false,
      drawerOpen: false,
      hasKey: false,
      readNotebook: false,
      codeKnown: false,
      toolboxOpen: false,
      hasHammer: false,
      hasMagnet: false,
      rugMoved: false,
      hasCog: false,
      clockWound: false,
      pinFixed: false,
      gearsTurn: false,
      catPetted: false,
      hasClapper: false,
      bellFixed: false,
      gearShelf: false,
      gearSill: false,
      gearBench: false,
      lanternLit: false,
      rung: false,
    },
    dialogue: null, // { speaker, text, shown, done }
    dialogueQueue: [],
    log: [], // lines the player has heard, newest last (for the NPC memory line)
    score: 0,
    scoreLines: [], // { label, points } for the win breakdown
    hintsUsed: 0,
    wrongUses: 0,
    elapsedSec: 0,
    hover: null, // hotspot id under the cursor
    mouse: { x: 0, y: 0 },
    muted: false,
    message: null, // small toast line above the inventory
    messageUntil: 0,
    clockMinutes: 47, // the Great Clock reads 11:47 PM at the start
    chimeFlash: 0,
  };
}

export const ITEMS = {
  'oil-can': { name: 'Oil Can', blurb: 'Marlow’s oil can. Smells of brass and rain.' },
  'brass-key': { name: 'Brass Key', blurb: 'The winding key. Heavy, warm, older than Pip.' },
  hammer: { name: 'Small Hammer', blurb: 'A clockmaker’s hammer, no bigger than a spoon.' },
  magnet: { name: 'Horseshoe Magnet', blurb: 'Lifts nails out of floorboards. And other things.' },
  cog: { name: 'Missing Cog', blurb: 'A brass cog with one bent tooth. It belongs in the tower.' },
  clapper: { name: 'Bell Clapper', blurb: 'The Great Bell’s tongue, fished out of the fountain.' },
  gear: { name: 'Brass Gear', blurb: 'A keepsake gear. Marlow collects them. Three are hidden.' },
};

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  const i = state.inventory.indexOf(id);
  if (i >= 0) state.inventory.splice(i, 1);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function setFlag(state, name, value = true) {
  state.flags[name] = value;
}

export function gearCount(state) {
  return ['gearShelf', 'gearSill', 'gearBench'].filter((f) => state.flags[f]).length;
}

export function puzzlesSolved(state) {
  const f = state.flags;
  return [
    f.drawerOiled, f.hasKey, f.toolboxOpen, f.rugMoved,
    f.clockWound, f.pinFixed, f.gearsTurn, f.hasClapper, f.bellFixed,
  ].filter(Boolean).length;
}
