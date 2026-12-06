// dialogue.js — one job: the dialogue bar: queue, typewriter, advance, NPC memory log.
export function say(state, speaker, text) {
  state.dialogueQueue.push({ speaker, text });
  if (!state.dialogue) nextLine(state);
  state.log.push(speaker + ': ' + text);
}

export function nextLine(state) {
  const line = state.dialogueQueue.shift();
  if (!line) { state.dialogue = null; return; }
  state.dialogue = { speaker: line.speaker, text: line.text, shown: 0, done: false };
}

export function advanceDialogue(state) {
  if (!state.dialogue) return false;
  if (!state.dialogue.done) {
    state.dialogue.shown = state.dialogue.text.length;
    state.dialogue.done = true;
    return true;
  }
  nextLine(state);
  return true;
}

export function tickDialogue(state) {
  const d = state.dialogue;
  if (d && !d.done) {
    d.shown = Math.min(d.text.length, d.shown + 2);
    if (d.shown >= d.text.length) d.done = true;
  }
}

export function dialogueOpen(state) {
  return state.dialogue !== null;
}
