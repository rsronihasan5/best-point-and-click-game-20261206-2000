// scenes.js — one job: the three rooms and every hotspot in them.
// Coordinates are in the 1280x720 canvas. The floor line is y=600; the inventory strip sits below it.
export const FLOOR_Y = 600;

function hs(id, x, y, w, h, verb, label, standX) {
  return { id, x, y, w, h, verb, label, standX: standX ?? x + w / 2 };
}

export const SCENES = {
  workshop: {
    name: 'The Workshop',
    title: 'Marlow’s Workshop — 11:47 PM',
    hotspots: [
      hs('marlow', 830, 300, 130, 300, 'talk', 'Marlow, the clockmaker', 800),
      hs('drawer', 250, 430, 180, 110, 'use', 'Desk drawer', 340),
      hs('shelf', 90, 170, 200, 130, 'take', 'Shelf with the oil can', 190),
      hs('notebook', 480, 380, 130, 70, 'look', 'Marlow’s notebook', 545),
      hs('toolbox', 660, 460, 140, 90, 'use', 'Locked toolbox', 730),
      hs('rug', 560, 560, 220, 50, 'use', 'Worn rug', 670),
      hs('bookshelf', 40, 280, 90, 260, 'look', 'Bookshelf', 120),
      hs('window', 1020, 120, 180, 180, 'look', 'Window to the tower', 1100),
      hs('doorTower', 1160, 330, 90, 270, 'exit', 'Door to the tower stairs', 1150),
    ],
  },
  tower: {
    name: 'The Clock Tower',
    title: 'The Clock Tower — 11:52 PM',
    hotspots: [
      hs('clockFace', 500, 90, 280, 280, 'use', 'The Great Clock', 640),
      hs('gearworks', 220, 430, 220, 150, 'use', 'Gearworks', 330),
      hs('bell', 950, 110, 190, 170, 'use', 'The Great Bell', 1040),
      hs('bellRope', 1010, 280, 60, 300, 'use', 'Bell rope', 1040),
      hs('pendulum', 590, 420, 100, 160, 'look', 'Pendulum', 640),
      hs('windowsill', 90, 220, 130, 70, 'look', 'Tower windowsill', 155),
      hs('doorWorkshop', 60, 400, 100, 200, 'exit', 'Door down to the workshop', 110),
      hs('doorCourtyard', 1170, 420, 80, 180, 'exit', 'Door out to the courtyard', 1160),
    ],
  },
  courtyard: {
    name: 'The Courtyard',
    title: 'The Courtyard — 11:55 PM',
    hotspots: [
      hs('fountain', 500, 360, 280, 180, 'use', 'The old fountain', 640),
      hs('cat', 850, 470, 120, 110, 'talk', 'Tick the cat', 880),
      hs('lantern', 250, 250, 90, 220, 'look', 'Festival lantern', 295),
      hs('bench', 90, 500, 160, 90, 'look', 'Bench', 170),
      hs('doorTower', 1130, 320, 100, 280, 'exit', 'Door to the tower', 1140),
    ],
  },
};

export function hotspotAt(sceneId, x, y) {
  const list = SCENES[sceneId].hotspots;
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function hotspotById(sceneId, id) {
  return SCENES[sceneId].hotspots.find((h) => h.id === id) || null;
}
