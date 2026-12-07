# Movement App

React + TypeScript + Vite PWA for a 100-day program: pancake flexibility, dead hangs and pull-ups, hip/IT-band mobility and core. The same routine runs every day.

## Tech Stack
- React 19, TypeScript, Tailwind CSS 3, Vite
- State: custom `useAppState` hook + `localStorage` (key: `movement_app_state`)
- No external state management library

## Key Files
- `app/src/hooks/useAppState.ts` — all state logic, day calculation
- `app/src/types/index.ts` — core types (`AppState`, `DayPlan`, etc.)
- `app/src/components/shared/SettingsSheet.tsx` — settings modal
- `app/src/App.tsx` — root component, wires everything together
- `app/src/data/workoutData.ts` — generates the 100-day plan: the same 13 exercises every day, with numbers ramped linearly from Day 1 to Day 100 via `ramp()`. No rest or milestone days. See `100_day_movement_plan.md` at the repo root.
- `app/src/data/exerciseDescriptions.ts`, `demoVideos.ts` — keyed by exercise `name`; keep them in sync with workoutData

## Day Calculation
`getCurrentTrainingDay(startDate, dayOffset)` in `useAppState.ts`:
- Computes `(today - startDate) + 1 + dayOffset`, clamped to [1, 100]
- Uses local midnight (appends `T00:00:00` before parsing)
- `dayOffset` is stored in `AppState.dayOffset` and persists in localStorage
- `setCurrentDay(day)` sets offset so the calendar-based day maps to `day`

## AppState Shape
```ts
{
  startDate: string | null   // YYYY-MM-DD, Day 1
  progress: DayProgress[]
  dayOffset: number          // manual day shift; default 0
}
```

## Settings
- Backup / Restore via base64-encoded JSON
- Reset All Progress
- **Current Day** — +/− buttons and number input to shift the current day

## Archived Program
Previous programs are parked, not deleted, and are not wired into the app:
- `/archive/handstand-program/`: the original 100-day handstand program
- `/archive/movement-program-v1/`: the 7-day-rotation movement program with milestones (crow, wheel, pistol)
