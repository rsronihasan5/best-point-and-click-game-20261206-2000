// score.js — one job: the score and its breakdown, shown on the win screen.
import { SCORE_LABELS } from './content.js';

export function award(state, kind, label, points) {
  state.score += points;
  state.scoreLines.push({ label, points });
  return points;
}

export function puzzleScore(state, label) {
  return award(state, 'puzzle', SCORE_LABELS.puzzle + ': ' + label, 100);
}

export function gearScore(state) {
  return award(state, 'gear', SCORE_LABELS.gear, 50);
}

export function hintPenalty(state) {
  state.score = Math.max(0, state.score - 25);
  state.scoreLines.push({ label: SCORE_LABELS.hint, points: -25 });
}

export function wrongPenalty(state) {
  state.score = Math.max(0, state.score - 5);
  state.scoreLines.push({ label: SCORE_LABELS.wrong, points: -5 });
}

export function winBonus(state) {
  const swift = Math.max(0, 120 - Math.floor(state.elapsedSec));
  award(state, 'win', SCORE_LABELS.win, 200);
  if (swift > 0) award(state, 'time', SCORE_LABELS.time, swift);
}
