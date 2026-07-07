import readline from 'readline';
import { ALL_ANIMATIONS } from '../animations/frames.js';

const MOODS = ['EXCITED', 'HAPPY', 'NEUTRAL', 'SAD', 'SICK', 'SLEEPING'];

let currentMoodIndex = 0;
let currentAnimation = null;
let currentFrameIndex = 0;
let tickCount = 0;

// ── ANSI helpers ─────────────────────────────────────────────
const A = {
  clear: '\x1b[H',
  clrEnd: '\x1b[0J',
  clrLine: '\x1b[K',
  reset: '\x1b[0m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  white: '\x1b[37m',
  magenta: '\x1b[35m',
  dim: '\x1b[2m',
  bold: '\x1b[1m'
};

const c = (code, str) => `${code}${str}${A.reset}`;

// ── Mood → Color mapping ─────────────────────────────────────
const MOOD_COLOR = {
  EXCITED:  A.cyan + A.bold,
  HAPPY:    A.green,
  NEUTRAL:  A.white,
  SAD:      A.yellow + A.dim,
  SICK:     A.red + A.bold,
  SLEEPING: A.blue + A.dim,
};

// ── Animation selection ──────────────────────────────────────
function pickAnimationForMood(mood) {
  const available = ALL_ANIMATIONS.filter(a =>
    a.mood && a.mood.includes(mood)
  );

  if (available.length === 0) {
    return {
      name: 'none',
      fps: 1,
      loop: true,
      frames: ['\n\n  (No animation for mood)\n\n']
    };
  }

  return available[Math.floor(Math.random() * available.length)];
}

// ── Mood change ──────────────────────────────────────────────
function changeMood() {
  currentMoodIndex = (currentMoodIndex + 1) % MOODS.length;
  resetAnimation();
}

// ── Reset animation ──────────────────────────────────────────
function resetAnimation() {
  const mood = MOODS[currentMoodIndex];
  currentAnimation = pickAnimationForMood(mood);
  currentFrameIndex = 0;
  tickCount = 0;
}

// ── Render loop ──────────────────────────────────────────────
function render() {
  const lines = [];
  const mood = MOODS[currentMoodIndex];
  const moodColor = MOOD_COLOR[mood] || A.white;

  lines.push('');
  lines.push(
    `  ${c(A.bold + A.cyan, '🎬 Animation Previewer')}   ` +
    `${c(A.dim, '[Mood: ')}${c(moodColor, mood)}${c(A.dim, ']')}`
  );

  lines.push(c(A.dim, '  ' + '─'.repeat(40)));
  lines.push('');

  if (currentAnimation) {
    const frame = currentAnimation.frames[currentFrameIndex];

    lines.push(
      `  ${c(A.dim, 'Animation: ')}${c(A.magenta, currentAnimation.name)} ` +
      `${c(A.dim, `(FPS: ${currentAnimation.fps}, Loop: ${currentAnimation.loop})`)}`
    );

    lines.push('');

    // 🐶 Colored pet (based on mood)
    frame.split('\n').forEach(l => {
      lines.push(`    ${c(moodColor, l)}`);
    });

    lines.push('');

    // Frame progression
    tickCount++;
    const ticksPerFrame = Math.max(
      1,
      Math.round(10 / currentAnimation.fps)
    );

    if (tickCount >= ticksPerFrame) {
      tickCount = 0;
      currentFrameIndex++;

      if (currentFrameIndex >= currentAnimation.frames.length) {
        if (currentAnimation.loop) {
          currentFrameIndex = 0;
        } else {
          resetAnimation(); // pick new animation
        }
      }
    }
  }

  lines.push(c(A.dim, '  ' + '─'.repeat(40)));

  // ✨ Optional mood flair
  if (mood === 'EXCITED') {
    lines.push(c(A.cyan, '  ✨ Your pet is full of energy! ✨'));
  } else if (mood === 'SICK') {
    lines.push(c(A.red, '  🤒 Your pet feels unwell...'));
  } else if (mood === 'SLEEPING') {
    lines.push(c(A.blue, '  💤 Sleeping peacefully...'));
  }

  lines.push(c(A.dim, '  Controls: [N] Next Mood  |  [Q] Quit'));
  lines.push('');

  process.stdout.write(
    A.clear +
    lines.map(line => line + A.clrLine).join('\n') +
    A.clrEnd
  );
}

// ── Start app ────────────────────────────────────────────────
function start() {
  readline.emitKeypressEvents(process.stdin);

  if (process.stdin.isTTY) {
    process.stdin.setRawMode(true);
  }

  process.stdin.on('keypress', (str, key) => {
    if (key.ctrl && key.name === 'c') process.exit(0);

    const k = key.name ? key.name.toLowerCase() : '';

    if (k === 'q') {
      process.stdout.write(A.clear + A.clrEnd);
      process.exit(0);
    }

    if (k === 'n') {
      changeMood();
      render();
    }
  });

  // Clear once at start
  process.stdout.write('\x1b[2J');

  resetAnimation();

  // Run at ~10 FPS
  setInterval(render, 100);
}

start();