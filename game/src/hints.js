// hints.js — one job: the next hint for where the player is stuck.
import { HINTS } from './content.js';

export function nextHint(state) {
  const f = state.flags;
  for (const h of HINTS) {
    if (h.when(f)) return h.text;
  }
  return 'Everything is done. Ring the bell and listen to midnight.';
}
