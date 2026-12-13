// echo-data.js — the sounding: ping the water, read the echo.
// One ping paints the cross-section: six depth layers, the school
// holding in each, and the layer your hook will drop through. The
// schools are seeded by water and day, so a ping is a reading, not
// a dice roll: same water, same day, same echo.

import { ECHO_LAYERS, SPECIES } from './species-data.js';

export { ECHO_LAYERS };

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

// A full ping: one school mark per layer, surface film to the sounding.
export function pingWater(spotId, day) {
  return ECHO_LAYERS.map((l) => schoolInLayer(spotId, day, l.layer));
}

// The reading the message banner speaks when the ping comes back.
export function echoReading(state) {
  const marks = pingWater(state.spotId, state.day);
  const mark = marks[state.echoLayer - 1];
  const layer = ECHO_LAYERS[state.echoLayer - 1];
  return `Echo: ${mark.count} ${mark.species.family} holding at ${layer.label}` +
    ` (${layer.name}). Drop the hook through their shadow.`;
}
