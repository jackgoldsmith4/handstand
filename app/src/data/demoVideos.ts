/**
 * YouTube demo video per exercise. Keys match `name` in ExerciseItem exactly.
 * `start` (seconds) jumps into a longer video at the right spot.
 */
type DemoVideo = { id: string; start?: number }

// Strength Side — "How to Pancake Stretch (Beginner to Advanced)"
const PANCAKE_VIDEO = 'CHRUb43S6RM'

export const DEMO_VIDEOS: Record<string, DemoVideo> = {
  'Standing good morning':     { id: PANCAKE_VIDEO, start: 20 },   // 0:20 wide-leg good morning
  'Jefferson curl':            { id: 'O6DsSMZnFIs' },              // OPEX Fitness
  'Butterfly pose':            { id: 'VAwm7Rh8yGA' },              // BODi / Yoga52
  'Cossack squat':             { id: PANCAKE_VIDEO, start: 616 },  // 10:16
  'Standing straddle':         { id: 'ZpjibmzYVeA' },              // The Sustainable Training Method
  'Dead hang':                 { id: 'OT-wTpxP9uo' },              // Flow Motion Fitness
  'Pull-ups':                  { id: 'iBtL9nX2qOs' },              // Chris Heria
  'Push-ups':                  { id: 's1X8e4JFdbE' },              // Jack Hanrahan Fitness
  'Couch stretch':             { id: 'WKo4APrwfXQ' },              // Flow Motion Fitness — progressions
  'Pigeon stretch':            { id: '8KtwYTVSd3E' },              // Flexrite (physiotherapist)
  'Deep squat hold':           { id: PANCAKE_VIDEO, start: 86 },   // 1:26
  'Hollow body hold':          { id: 'HAfUt2Cco74' },              // Zack Henderson — progressions
  'Side plank with leg raise': { id: 't2kLM7IG7Ic' },
}

export function demoEmbedUrl(name: string): string | null {
  const v = DEMO_VIDEOS[name]
  if (!v) return null
  const start = v.start ? `&start=${v.start}` : ''
  return `https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1${start}`
}
