// ============================================================
// frames.js — All animation frame data for all animals
// ============================================================

export const FRAME_HEIGHT = 6;

function pad(str) {
  const lines = str.split('\n');
  while (lines.length < FRAME_HEIGHT) lines.push('');
  return lines.slice(0, FRAME_HEIGHT).join('\n');
}

// ── DOG ────────────────────────────────────────────────────────
const DOG = {
  idle: {
    name: 'idle', fps: 1, loop: true,
    frames: [
      pad(` / \\__\n(  ^.^  @\\\n/         O\n/   (____/\n/_____/  U\n`),
      pad(` / \\__\n(  ^.^  @\\\n/         O\n/   (____/\n/_____/ U \n`),
    ],
  },
  walk_left: {
    name: 'walk_left', fps: 2, loop: true,
    frames: [
      pad(`  / \\__\n (  ^.^ @\\\n /        O\n /  (____/\n/ /   U\n`),
      pad(`  / \\__\n (  ^.^ @\\\n /        O\n /  (____/\n/   U /\n`),
      pad(`  / \\__\n (  ^.^ @\\\n /        O\n /  (____/\n/ U   /\n`),
    ],
  },
  walk_right: {
    name: 'walk_right', fps: 2, loop: true,
    frames: [
      pad(`   __/ \\\n  /@.^  )\n  O       \\\n   \\____) \\\n      U\\ \\\n`),
      pad(`   __/ \\\n  /@.^  )\n  O       \\\n   \\____) \\\n     \\ U\\\n`),
      pad(`   __/ \\\n  /@.^  )\n  O       \\\n   \\____) \\\n    \\ \\ U\n`),
    ],
  },
  sniff: {
    name: 'sniff', fps: 2, loop: false,
    frames: [
      pad(` / \\__\n(  ^.^  @\\\n/         O\n/  (____/\n/__/ U\n`),
      pad(` / \\__\n(  0.0  @\\\n/  *sniff* O\n/  (____/\n/__/ U\n`),
      pad(` / \\__\n(  ^.^  @\\\n/         O\n/  (____/\n/__/ U\n`),
    ],
  },
  scratch: {
    name: 'scratch', fps: 2, loop: false,
    frames: [
      pad(` / \\__\n(  ^.^  @\\\n|/o       O\n/  (____/\n/_____/ U\n`),
      pad(` / \\__\n(  x.^  @\\\n|\\o       O\n/  (____/\n/_____/ U\n`),
      pad(` / \\__\n(  ^.^  @\\\n|/o       O\n/  (____/\n/_____/ U\n`),
    ],
  },
  roll_over: {
    name: 'roll_over', fps: 1, loop: false,
    frames: [
      pad(` / \\__\n(  ^.^  @\\\n/         O\n/   (____/\n/_____/ U\n`),
      pad(`\n  _______\n /^.^    \\\n| legs up|\n\\_______/\n`),
      pad(`\n  _______\n /  U U  \\\n| rolled! |\n\\_______/\n`),
      pad(` / \\__\n(  ^.^  @\\\n/         O\n/   (____/\n/_____/ U\n`),
    ],
  },
  chase_tail: {
    name: 'chase_tail', fps: 2, loop: false,
    frames: [
      pad(` / \\__\n(  o.o  @\\\n/ > spin  O\n/   (____/\n/_____/ U\n`),
      pad(` / \\__\n(  @.@  \\\n/ spin <  O\n/   (____/\nU /_____/\n`),
      pad(` / \\__\n(  o.o  @\\\n/ > spin  O\n/   (____/\n/_____/ U\n`),
      pad(` / \\__\n(  ^.^  @\\\n/ got it! O\n/   (____/\n/_____/ U\n`),
    ],
  },
  whimper: {
    name: 'whimper', fps: 1, loop: true,
    frames: [
      pad(` / \\__\n(  ;.; @\\\n/    '    O\n/  (____/\n/____/ U\n`),
      pad(` / \\__\n(  ;.;  @\\\n/   ''    O\n/  (____/\n/____/ U\n`),
    ],
  },
  sick: {
    name: 'sick', fps: 1, loop: true,
    frames: [
      pad(` / \\__\n(  x.x  @\\\n/ *shiver* O\n/  (____/\n/____/ U\n`),
      pad(` / \\__\n(  x.x  @\\\n/ *shiver* O\n/ *(____/\n/____/ U\n`),
    ],
  },
  sleep: {
    name: 'sleep', fps: 1, loop: true,
    frames: [
      pad(`  z\n / \\__\n(-  @\\\n/  zzz  O\n\\_______/\n`),
      pad(`  z Z\n / \\__\n(-  @\\\n/  zzz  O\n\\_______/\n`),
      pad(`  z Z z\n / \\__\n(-  @\\\n/  zzz  O\n\\_______/\n`),
    ],
  },
  level_up: {
    name: 'level_up', fps: 2, loop: false,
    frames: [
      pad(` / \\__\n(  ^.^  @\\\n/  \\o/   O\n/  (____/\n/_____/ U\n`),
      pad(` ★ ★ ★\n/ \\__★\n( ^.^ @\\\n/  \\o/ O\n/_____/ U\n`),
      pad(` / \\__\n(  ^.^  @\\\n/ LEVEL UP O\n/  (____/\n/_____/ U\n`),
      pad(` ★ ★ ★\n/ \\__★\n( ^.^ @\\\n/  \\o/ O\n/_____/ U\n`),
    ],
  },
  trick: {
    name: 'trick', fps: 2, loop: false,
    frames: [
      pad(` / \\__\n(  ^.^  @\\\n/ * yip! * O\n/  (____/\n/_____/ U\n`),
      pad(` / \\__\n(  >.<  @\\\n/ working  O\n/  (____/\n/_____/ U\n`),
      pad(` / \\__\n(  ^-^  @\\\n/ * done! * O\n/  (____/\n/_____/ U\n`),
    ],
  },
};

// ── CAT ────────────────────────────────────────────────────────
const CAT = {
  idle: {
    name: 'idle', fps: 1, loop: true,
    frames: [
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n       ~U\n`),
    ],
  },
  walk_left: {
    name: 'walk_left', fps: 2, loop: true,
    frames: [
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n / /   U\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n /   U /\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n / U   /\n`),
    ],
  },
  walk_right: {
    name: 'walk_right', fps: 2, loop: true,
    frames: [
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n _(_____)\n U   \\ \\\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n _(_____)\n  U \\  \\\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n _(_____)\n   U  \\ \\\n`),
    ],
  },
  sniff: {
    name: 'sniff', fps: 2, loop: false,
    frames: [
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( 0.0 )\n  > * < sniff\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n        U\n`),
    ],
  },
  scratch: {
    name: 'scratch', fps: 2, loop: false,
    frames: [
      pad(`  /\\_/\\\n ( o.o )\n |/o^ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( x.o )\n |\\o^ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( o.o )\n |/o^ <\n (_____)_\n        U\n`),
    ],
  },
  roll_over: {
    name: 'roll_over', fps: 1, loop: false,
    frames: [
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n        U\n`),
      pad(`\n   meow~\n ^ >.< ^\n (_____)\n`),
      pad(`\n   meow~\n ^ U.U ^\n (_____)\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n        U\n`),
    ],
  },
  chase_tail: {
    name: 'chase_tail', fps: 2, loop: false,
    frames: [
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( @.@ )~U\n  > ^ <\n (_____)\n`),
      pad(`  /\\_/\\\n ( o.o )\n  > ^ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( ^.^ )\n  > * < got it!\n (_____)_\n        U\n`),
    ],
  },
  whimper: {
    name: 'whimper', fps: 1, loop: true,
    frames: [
      pad(`  /\\_/\\\n ( ;.; )\n  > ~ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( ;.; )\n  > m < meow..\n (_____)_\n        U\n`),
    ],
  },
  sick: {
    name: 'sick', fps: 1, loop: true,
    frames: [
      pad(`  /\\_/\\\n ( x.x )\n  > ~ <\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( x.x )\n  > ~ < *shiver*\n (_____)_\n        U\n`),
    ],
  },
  sleep: {
    name: 'sleep', fps: 1, loop: true,
    frames: [
      pad(`  z\n  /\\_/\\\n ( -.- )\n  > v <\n (_____)_\n`),
      pad(`  z Z\n  /\\_/\\\n ( -.- )\n  > v <\n (_____)_\n`),
      pad(`  z Z z\n  /\\_/\\\n ( -.- )\n  > v <\n (_____)_\n`),
    ],
  },
  level_up: {
    name: 'level_up', fps: 2, loop: false,
    frames: [
      pad(`  /\\_/\\\n ( ^.^ )\n  > \\o/ <\n (_____)_\n        U\n`),
      pad(` ★ ★ ★\n  /\\_/\\ ★\n ( ^.^ )\n  > \\o/ <\n (_____)_\n`),
      pad(`  /\\_/\\\n ( ^.^ ) LEVEL UP\n  > \\o/ <\n (_____)_\n        U\n`),
      pad(` ★ ★ ★\n  /\\_/\\ ★\n ( ^.^ )\n  > \\o/ <\n (_____)_\n`),
    ],
  },
  trick: {
    name: 'trick', fps: 2, loop: false,
    frames: [
      pad(`  /\\_/\\\n ( ^.^ )\n  > * < meow!\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( >.< )\n  > * < working\n (_____)_\n        U\n`),
      pad(`  /\\_/\\\n ( ^-^ )\n  > * < done!\n (_____)_\n        U\n`),
    ],
  },
};

// ── RABBIT ────────────────────────────────────────────────────────
const RABBIT = {
  idle: {
    name: 'idle', fps: 1, loop: true,
    frames: [
      pad(`  (\\ /)\n  ( . .)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( ^ ^)\n  c(\" )(\")\n`),
    ],
  },
  walk_left: {
    name: 'walk_left', fps: 2, loop: true,
    frames: [
      pad(`   (\\ /)\n   ( . .)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( . .)\n c(\" )(\")\n`),
      pad(` (\\ /)\n ( . .)\nc(\" )(\")\n`),
    ],
  },
  walk_right: {
    name: 'walk_right', fps: 2, loop: true,
    frames: [
      pad(` (\\ /)\n ( . .)\nc(\" )(\")\n`),
      pad(`  (\\ /)\n  ( . .)\n c(\" )(\")\n`),
      pad(`   (\\ /)\n   ( . .)\n  c(\" )(\")\n`),
    ],
  },
  sniff: {
    name: 'sniff', fps: 2, loop: false,
    frames: [
      pad(`  (\\ /)\n  ( . .)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( 0 0) *sniff*\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( . .)\n  c(\" )(\")\n`),
    ],
  },
  scratch: {
    name: 'scratch', fps: 2, loop: false,
    frames: [
      pad(`  (\\ /)\n  ( . .)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( > .)\n /c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( . .)\n  c(\" )(\")\n`),
    ],
  },
  roll_over: {
    name: 'roll_over', fps: 1, loop: false,
    frames: [
      pad(`  (\\ /)\n  ( . .)\n  c(\" )(\")\n`),
      pad(`\n  (\")(\")o\n  ( . . )\n  (/ \\)\n`),
      pad(`\n  (\")(\")o\n  ( ^ ^ )\n  (/ \\)\n`),
      pad(`  (\\ /)\n  ( . .)\n  c(\" )(\")\n`),
    ],
  },
  chase_tail: {
    name: 'chase_tail', fps: 2, loop: false,
    frames: [
      pad(`  (\\ /)\n  ( o o)\n  c(\" )(\")\n`),
      pad(`  (/ \\)\n  (o o )\n  (\")(\")o\n`),
      pad(`  (\\ /)\n  ( o o)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( ^ ^) hop!\n  c(\" )(\")\n`),
    ],
  },
  whimper: {
    name: 'whimper', fps: 1, loop: true,
    frames: [
      pad(`  (\\ /)\n  ( ; ;)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( ; ;) squeak..\n  c(\" )(\")\n`),
    ],
  },
  sick: {
    name: 'sick', fps: 1, loop: true,
    frames: [
      pad(`  (\\ /)\n  ( x x)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( x x) *shiver*\n  c(\" )(\")\n`),
    ],
  },
  sleep: {
    name: 'sleep', fps: 1, loop: true,
    frames: [
      pad(`  z\n  (\\ /)\n  ( - -)\n  c(\" )(\")\n`),
      pad(`  z Z\n  (\\ /)\n  ( - -)\n  c(\" )(\")\n`),
      pad(`  z Z z\n  (\\ /)\n  ( - -)\n  c(\" )(\")\n`),
    ],
  },
  level_up: {
    name: 'level_up', fps: 2, loop: false,
    frames: [
      pad(`  (\\ /)\n  ( ^ ^)\n  c(\" )(\")\n`),
      pad(` ★ ★ ★\n  (\\ /) ★\n  ( ^ ^)\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( ^ ^) LEVEL UP\n  c(\" )(\")\n`),
      pad(` ★ ★ ★\n  (\\ /) ★\n  ( ^ ^)\n  c(\" )(\")\n`),
    ],
  },
  trick: {
    name: 'trick', fps: 2, loop: false,
    frames: [
      pad(`  (\\ /)\n  ( ^ ^) hop!\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( > <) working\n  c(\" )(\")\n`),
      pad(`  (\\ /)\n  ( ^ ^) done!\n  c(\" )(\")\n`),
    ],
  },
};

export const ANIMALS = {
  dog: DOG,
  cat: CAT,
  rabbit: RABBIT
};

export function getFrames(animalType) {
  return ANIMALS[animalType] || DOG;
}