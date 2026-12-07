import type { DayPlan, ExerciseItem, Phase } from '../types'

// ─── One routine, every day, for 100 days. ────────────────────────────────────
// Same 13 exercises in the same order each morning (see 100_day_movement_plan.md).
// No rest days, no milestone days — every number ramps a little from Day 1 to
// Day 100. Phases are display labels only, plus the points where a few cues
// change (pancake depth, Jefferson curl weight, the 4th pull-up set).

const PHASE_LABELS: Record<Phase, string> = {
  1: 'Learn the Positions',
  2: 'Build Depth',
  3: 'Own It',
}

function phaseOf(day: number): Phase {
  if (day <= 33) return 1
  if (day <= 67) return 2
  return 3
}

/** Linear Day 1 → Day 100 interpolation, rounded to the nearest `step`. */
function ramp(day: number, start: number, end: number, step = 1): number {
  const raw = start + ((end - start) * (day - 1)) / 99
  return Math.round(raw / step) * step
}

function fmtTime(s: number): string {
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  const r = s % 60
  return r === 0 ? `${m}:00` : `${m}:${String(r).padStart(2, '0')}`
}

const e = (day: number, idx: number, name: string, detail: string, opts: Partial<ExerciseItem> = {}): ExerciseItem => ({
  id: `d${day}-${idx}`,
  name,
  detail,
  isWarmup: false,
  isGoal: false,
  ...opts,
})

// ─── Block 1: Pancake ─────────────────────────────────────────────────────────

const JEFFERSON_LOAD: Record<Phase, string> = {
  1: 'bodyweight only',
  2: 'hold a light weight (water bottle)',
  3: 'hold a light weight (water bottle or light backpack)',
}

const STRADDLE_DEPTH: Record<Phase, string> = {
  1: 'hands on the floor or a block',
  2: 'elbows toward the floor',
  3: 'head toward the floor',
}

function pancakeBlock(day: number, ph: Phase): ExerciseItem[] {
  const butterfly = ramp(day, 45, 90, 5)
  const straddle = ramp(day, 45, 90, 5)
  return [
    e(day, 1, 'Standing good morning', `2 × ${ramp(day, 8, 15)}, flat back, hinge until the hamstrings pull`, { sets: 2 }),
    e(day, 2, 'Jefferson curl', `2 × ${ramp(day, 5, 8)} slow, ${JEFFERSON_LOAD[ph]}`, { sets: 2 }),
    e(day, 3, 'Butterfly pose', `${fmtTime(butterfly)} hold, fold from the hips`, { timerSeconds: butterfly }),
    e(day, 4, 'Cossack squat', `2 × ${ramp(day, 4, 8)} each side`, { sets: 2 }),
    e(day, 5, 'Standing straddle', `${fmtTime(straddle)} hold, ${STRADDLE_DEPTH[ph]}`, { timerSeconds: straddle }),
  ]
}

// ─── Block 2: Bar ─────────────────────────────────────────────────────────────

function barBlock(day: number): ExerciseItem[] {
  const hang = ramp(day, 40, 180, 5)
  const pullSets = day >= 50 ? 4 : 3
  return [
    e(day, 6, 'Dead hang', `1 × ${fmtTime(hang)} continuous — if you drop early, rest and hang again until the total hits ${fmtTime(hang)}`, { timerSeconds: hang }),
    e(day, 7, 'Pull-ups', `${pullSets} × ${ramp(day, 4, 8)}, stop 2 reps short of failure`, { sets: pullSets }),
  ]
}

// ─── Block 3: Push ────────────────────────────────────────────────────────────

const pushBlock = (day: number): ExerciseItem[] => [
  e(day, 8, 'Push-ups', `2 × ${ramp(day, 10, 25)}, stop 2 reps short of failure`, { sets: 2 }),
]

// ─── Block 4: Hip / hamstring / IT-band mobility ──────────────────────────────

function mobilityBlock(day: number): ExerciseItem[] {
  const side = ramp(day, 30, 45, 5)
  const squat = ramp(day, 30, 60, 5)
  return [
    e(day, 9, 'Couch stretch', `${side}s each side, squeeze the glute of the back leg`, { timerSeconds: side, sets: 2 }),
    e(day, 10, 'Pigeon stretch', `${side}s each side (figure-4 on your back works too)`, { timerSeconds: side, sets: 2 }),
    e(day, 11, 'Deep squat hold', `${squat}s, heels flat`, { timerSeconds: squat }),
  ]
}

// ─── Block 5: Core — always last ──────────────────────────────────────────────

function coreBlock(day: number): ExerciseItem[] {
  const hold = ramp(day, 20, 45, 5)
  return [
    e(day, 12, 'Hollow body hold', `${hold}s, low back pressed into the floor`, { timerSeconds: hold }),
    e(day, 13, 'Side plank with leg raise', `${hold}s each side, top leg lifted`, { timerSeconds: hold, sets: 2 }),
  ]
}

// ─── Assemble all 100 days ────────────────────────────────────────────────────

function buildDay(day: number): DayPlan {
  const ph = phaseOf(day)
  return {
    day,
    type: 'training',
    phase: ph,
    phaseLabel: PHASE_LABELS[ph],
    exercises: [
      ...pancakeBlock(day, ph),
      ...barBlock(day),
      ...pushBlock(day),
      ...mobilityBlock(day),
      ...coreBlock(day),
    ],
  }
}

export const WORKOUT_DATA: DayPlan[] = Array.from({ length: 100 }, (_, i) => buildDay(i + 1))
