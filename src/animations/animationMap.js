// ============================================================
// animationMap.js — Maps mood / event → animation selection
// ============================================================
// Returns the string name of the best animation to play given
// the current mood and an optional triggering event.

// ── Mood → idle-pool (randomly chosen when nothing special) ──
const MOOD_IDLE_POOL = {
  EXCITED:  ['walk_left', 'walk_right', 'chase_tail', 'roll_over', 'scratch', 'sniff'],
  HAPPY:    ['walk_left', 'walk_right', 'scratch', 'sniff', 'idle'],
  NEUTRAL:  ['idle', 'sniff'],
  SAD:      ['whimper'],
  SICK:     ['sick'],
  SLEEPING: ['sleep'],
};

// ── Event → forced animation (overrides mood pool) ───────────
const EVENT_ANIMATION = {
  'level_up': 'level_up',
  'trick':    'trick',
  'play':     'trick',
};

/**
 * Returns the animation name to play right now.
 * @param {string}      mood   - Current pet mood key
 * @param {string|null} event  - Optional event name (e.g. 'trick')
 * @returns {string}  An animation name (e.g. 'idle')
 */
export function getAnimationName(mood, event = null) {
  // Event-driven overrides always win
  if (event && EVENT_ANIMATION[event]) {
    return EVENT_ANIMATION[event];
  }

  // Sleeping overrides everything else
  if (mood === 'SLEEPING') return 'sleep';

  const pool = MOOD_IDLE_POOL[mood] ?? ['idle'];

  // Weighted random pick: walk variants feel more common in excited mood
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Returns the animation names that should play after a special event,
 * then transitions back to the mood-appropriate idle.
 */
export function getEventThenIdle(mood, event) {
  return {
    event: getAnimationName(mood, event),
    idle:  getAnimationName(mood, null),
  };
}