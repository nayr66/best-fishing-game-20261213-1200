// lantern-data.js — the ring: lantern light on the water, schools lit.
// Lantern light paints the cross-section: six depth layers, the school
// holding in each, and the layer your hook will drop through. The
// schools are seeded by water and day, so the ring is a reading, not
// a dice roll: same water, same day, same ring.

import { DEPTH_LAYERS, SPECIES } from './species-data.js';

export { DEPTH_LAYERS };

function seededRand(seed) {
  let s = (seed * 2654435761) % 4294967296;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function spotSeed(spotId) {
  let h = 0;
  for (let i = 0; i < spotId.length; i++) h = (h * 31 + spotId.charCodeAt(i)) % 100003;
  return h;
}

// The school holding in one layer of one water on one day: species,
// size of the mark, and where across the cross-section it hangs.
export function schoolInLayer(spotId, day, layer) {
  const rng = seededRand(spotSeed(spotId) + day * 977 + layer * 131);
  const pool = SPECIES.filter((s) => s.depth === layer);
  const species = pool[Math.floor(rng() * pool.length)];
  return {
    layer,
    species,
    count: 3 + Math.floor(rng() * 14),
    xFrac: 0.18 + rng() * 0.68,
    strength: +(0.35 + rng() * 0.65).toFixed(2),
  };
}

// The whole ring: one school mark per layer, surface to the dark.
export function lanternSchools(spotId, day) {
  return DEPTH_LAYERS.map((l) => schoolInLayer(spotId, day, l.layer));
}

// The reading the message banner speaks when the lantern rings.
export function lanternReading(state) {
  const marks = lanternSchools(state.spotId, state.day);
  const mark = marks[state.depthLayer - 1];
  const layer = DEPTH_LAYERS[state.depthLayer - 1];
  return `In the ring: ${mark.count} ${mark.species.family} holding at ${layer.label}` +
    ` (${layer.name}). Drop the hook through their shadow.`;
}
