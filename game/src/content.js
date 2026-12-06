// content.js — one job: every word in the game: dialogue, descriptions, hints, labels.
// Nothing here is copied from any other game. All names are invented for this game.
export const INTRO = {
  title: 'The Clockmaker’s Last Key',
  sub: 'A point and click tale in three rooms',
  body: 'The Great Clock stopped at 11:47. If it does not chime at midnight, the festival lanterns will never light — and Marlow, the clockmaker, will lose the shop his grandfather built.\n\nYou are Pip, his apprentice. Walk with a click. Talk, look, take and use with a click. Your lantern is lit. Midnight is coming.',
  begin: 'Click anywhere to begin',
};

export const MARLOW_LINES = {
  first: 'Pip! There you are. The Great Clock stopped at 11:47, and midnight will not wait for an old man’s hands. The winding key is in my desk drawer — but the drawer has stuck fast again. Oil it, lad. Oil it and bring me that key.',
  afterOil: 'You oiled my drawer? Good hands, Pip. Now the key — brass, heavy, older than you. It is inside.',
  afterKey: 'That’s the one. The winding key! Now up the tower, and mind the stairs — the third one creaks like a guilty conscience.',
  afterWound: 'It ticks! I can hear it from here, Pip. But the minute hand sticks — the pin is bent. My hammer is in the toolbox. The code is the year the first bell rang. My notebook knows it.',
  afterFixed: 'The gears turn, the hands move… You have done in one evening what I have put off for a year. Only the bell is left. Its clapper is gone — Tick has been staring at the fountain all week.',
  afterBell: 'The clapper! Put it back, Pip, and pull the rope when the clock strikes twelve. Then stand back and listen.',
  idle: 'What are you waiting for, Pip? The clock won’t fix itself. Well — it might. It is a clock. But it won’t.',
};

export const TICK_LINES = {
  first: 'Tick the cat blinks at you slowly, then stares very deliberately at the fountain, then back at you. Cats do not point. This one is trying.',
  petted: 'Tick purrs like a small engine and bats at the fountain water with one paw. Something glints below the surface.',
  idle: 'Tick yawns, showing every tooth, and goes back to watching the fountain.',
};

export const DESCRIPTIONS = {
  drawerStuck: 'The desk drawer. It is stuck fast — the wood has swollen with damp. It needs oil, not force.',
  drawerOiled: 'The drawer slides open now, smooth as a sigh. Inside, on a bed of blue cloth, lies the brass winding key.',
  drawerEmpty: 'The drawer stands open and empty. The blue cloth is still warm where the key lay.',
  shelf: 'The shelf holds oil cans, jars of screws, and a row of Marlow’s brass gears. One oil can is full.',
  shelfEmpty: 'The shelf holds jars of screws and a row of brass gears. The oil can is gone — it is in your pocket now.',
  notebook: 'Marlow’s notebook, open to a page that reads: “The first bell rang in the year the town was founded — 1894. I set the toolbox to it, so I never forget.”',
  notebookRead: 'The notebook again: 1894. The year the first bell rang. The toolbox code.',
  toolboxLocked: 'The toolbox is shut with a three-digit brass lock. Marlow never could remember numbers, so he hid them in stories.',
  toolboxLockedNoCode: 'The toolbox is shut with a three-digit brass lock. Marlow’s notebook might know the number.',
  toolboxOpen: 'The toolbox stands open: a small hammer and a horseshoe magnet, each in its own felt slot.',
  rug: 'A rug, worn thin in the middle, over the floorboards by the workbench.',
  rugMoved: 'The rug is folded back. One floorboard is loose — and under it, a brass cog, hidden years ago.',
  floorboard: 'A loose floorboard. Under it, a brass cog with one bent tooth, wrapped in oilcloth.',
  window: 'Through the window: the tower, black against a violet sky, and the moon like a coin on its side.',
  bookshelf: 'Books on clocks, books on bells, one book on how to apologise to a clock. Behind the third book, something brass glints.',
  clockStuck: 'The Great Clock. Its hands read 11:47 and will not move. The winding hole waits for its key.',
  clockWound: 'The clock ticks! The hands creep toward midnight — but the minute hand judders and sticks at 11:55. The pin is bent.',
  clockFixed: 'The clock ticks true now. The hands sweep toward twelve, and the gears hum below like bees.',
  gearworks: 'The gearworks — a forest of brass wheels. One wheel is missing a cog, and the whole forest leans.',
  gearworksFixed: 'The gearworks turn, every wheel carrying the next, smooth as water over stones.',
  bellNoClapper: 'The Great Bell hangs silent. Its clapper is gone — without it, the bell is only a very expensive hat.',
  bellFixed: 'The bell is whole again, clapper and all. It waits for midnight, and for your hand on the rope.',
  pendulum: 'The pendulum swings, slow and certain, counting seconds the clock has not yet earned.',
  windowsill: 'The tower windowsill, dusty with years. A brass gear sits there, left by some forgetful clockmaker.',
  fountain: 'The courtyard fountain, green with age. Something glints at the bottom, just out of reach.',
  fountainMagnet: 'The magnet pulls — and up comes the Great Bell’s clapper, dripping and triumphant.',
  lantern: 'The festival lantern, unlit. It will light itself when the clock chimes — Marlow swears it. He also swears the cat can tell time.',
  lanternLit: 'The lantern burns gold. All down the street, the other lanterns answer it, one by one.',
  bench: 'A bench with a view of the tower. Under it, in the dust, a brass gear someone dropped.',
  doorTower: 'The door to the clock tower stairs. The third step creaks like a guilty conscience.',
  doorWorkshop: 'The door back down to the workshop, where the kettle is probably boiling itself dry.',
  doorCourtyard: 'The courtyard door. Cold air and fountain water smell.',
  cat: 'Tick, Marlow’s cat. He knows where everything in this town is hidden, and tells no one.',
  marlow: 'Marlow, the clockmaker. White beard, brass spectacles, hands that have fixed ten thousand clocks and never once been on time.',
};

export const HINTS = [
  { when: (f) => !f.drawerOiled, text: 'The desk drawer is stuck. The oil can on the shelf would loosen it.' },
  { when: (f) => f.drawerOiled && !f.hasKey, text: 'The drawer is open now. Take the brass key from inside it.' },
  { when: (f) => f.hasKey && !f.readNotebook, text: 'Marlow’s toolbox is locked. His notebook on the desk knows the code — read it.' },
  { when: (f) => f.codeKnown && !f.toolboxOpen, text: 'The toolbox code is 1894, the year the first bell rang. Open the toolbox.' },
  { when: (f) => f.toolboxOpen && !f.rugMoved, text: 'A cog is missing from the tower gearworks. Something is hidden under the rug by the workbench.' },
  { when: (f) => f.hasCog && !f.clockWound, text: 'Take the brass key up to the tower and wind the Great Clock.' },
  { when: (f) => f.clockWound && !f.pinFixed, text: 'The minute hand sticks on a bent pin. The small hammer from the toolbox will straighten it.' },
  { when: (f) => f.pinFixed && !f.gearsTurn, text: 'The gearworks are missing a cog. The cog from under the rug belongs there.' },
  { when: (f) => f.gearsTurn && !f.hasClapper, text: 'The bell needs its clapper. Tick the cat keeps staring at the fountain — try the magnet there.' },
  { when: (f) => f.hasClapper && !f.bellFixed, text: 'Put the clapper back on the Great Bell, then pull the rope.' },
  { when: (f) => f.bellFixed && !f.rung, text: 'Everything is ready. Pull the bell rope and ring in midnight!' },
];

export const USE_FAILS = {
  default: 'That does not belong there. Pip tries it anyway, because apprentices must try everything once.',
  wrongKey: 'The key turns nothing here. It only fits the Great Clock.',
  oilWrong: 'Oil would only make that slippery. Pip puts the can away, wisely.',
  hammerWrong: 'Pip raises the hammer, thinks better of it, and lowers it again.',
};

export const WIN = {
  headline: 'MIDNIGHT — THE CLOCK CHIMES',
  marlow: 'Listen, Pip. That is the sound of a town waking up. You oiled my drawer, you found my key, you read my notebook, you wound my clock and you fished my bell out of a fountain. I have had apprentices for fifty years, and you are the first one I would trust with the shop. Now — light the lantern. It is your town now, too.',
  sub: 'The lanterns light down the whole street, one by one, like stars deciding to come down.',
};

export const SCORE_LABELS = {
  puzzle: 'Puzzle solved',
  gear: 'Hidden brass gear',
  hint: 'Hint taken',
  wrong: 'Wrong try',
  win: 'Midnight chime',
  time: 'Swift hands bonus',
};
