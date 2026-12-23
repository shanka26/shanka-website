// Poses for the persistent laptop, one per page section.
// x / y: position in viewport half-extents (-1 left/bottom … 1 right/top)
// rx / ry / rz: rotation in radians (rx = PI/2 means lying flat, top facing the viewer)
// lid: how far the lid is open, in radians (0 closed, ~1.9 fully open)
// scale: relative to a responsive base size
// screen: 'service' shows whichever service the visitor picked
// m: overrides for narrow (phone) viewports
export const STAGES = {
  // On phones the picker fills the first screen, so the laptop waits above it.
  hero: {
    x: 0.52, y: 0.06, rx: 0.2, ry: -0.42, rz: 0.02, lid: 1.85, scale: 0.95, screen: 'service',
    m: { x: 0, y: 1.6, scale: 0.8 },
  },
  service: {
    x: -0.45, y: -0.16, rx: 0.16, ry: 0.34, rz: 0, lid: 1.85, scale: 1.15, screen: 'service',
    m: { x: 0, y: 0.38, ry: 0.2, scale: 0.88 },
  },
  away: {
    x: -0.5, y: 1.8, rx: 0.5, ry: 0.9, rz: -0.2, lid: 1.2, scale: 0.8, screen: 'service', glow: 0,
    m: { x: 0 },
  },
}

export function resolveStage(name, narrow) {
  const base = STAGES[name]
  if (!base) return null
  return narrow && base.m ? { ...base, ...base.m } : base
}
