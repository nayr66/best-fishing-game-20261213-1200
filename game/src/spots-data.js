// spots-data.js — the six waters of LANTERN RING.
// Each water has its own sky, colour, depth and unlock level; the
// hour and tide clocks shift which schools the lantern finds there.

export const HOURS = [
  { id: 'dawn',  name: 'Dawn',  sky: ['#2b3a67', '#e88ca0', '#ffd9a0'], sun: 0.16 },
  { id: 'day',   name: 'Day',   sky: ['#3d7ac8', '#7fc4e8', '#dff3ff'], sun: 0.5 },
  { id: 'dusk',  name: 'Dusk',  sky: ['#2a2356', '#b84a6e', '#ffb84d'], sun: 0.84 },
  { id: 'night', name: 'Night', sky: ['#070d24', '#16224d', '#2c3e70'], sun: -1 },
];

export const WEATHERS = [
  { id: 'calm',   name: 'Calm',   biteMul: 1.0,  ripple: 0.4 },
  { id: 'breeze', name: 'Breeze', biteMul: 1.15, ripple: 1.0 },
  { id: 'rain',   name: 'Rain',   biteMul: 1.35, ripple: 1.8 },
  { id: 'mist',   name: 'Mist',   biteMul: 1.25, ripple: 0.2 },
  { id: 'storm',  name: 'Storm',  biteMul: 0.8,  ripple: 2.6 },
];

export const TIDES = [
  { id: 'flood', name: 'Flood tide', depthBonus: 1 },
  { id: 'slack', name: 'Slack water', depthBonus: 0 },
  { id: 'ebb',   name: 'Ebb tide',   depthBonus: 0 },
  { id: 'low',   name: 'Low water',  depthBonus: -1 },
];

// Six waters, shallow millpond to the blackwater deep. Each unlocks
// by angler level and holds its own resident species.
export const SPOTS = [
  { id: 'millpond',     name: 'Millpond',      depth: 3, unlock: 1, water: ['#2e6f8e', '#123c52'], shore: '#5a4632', note: 'Still water, patient carp' },
  { id: 'reedmarsh',    name: 'Reed Marsh',    depth: 3, unlock: 1, water: ['#3a7d6b', '#173f36'], shore: '#4d5a33', note: 'Perch hide in the reed beds' },
  { id: 'harboursteps', name: 'Harbour Steps', depth: 4, unlock: 3, water: ['#2b5f8f', '#102f4a'], shore: '#5d5648', note: 'Pike patrol the moored boats' },
  { id: 'mirrorlake',   name: 'Mirror Lake',   depth: 4, unlock: 5, water: ['#5a7fc8', '#24386e'], shore: '#4a5a6e', note: 'Koi worth a small fortune' },
  { id: 'lanternpier',  name: 'Lantern Pier',  depth: 5, unlock: 7, water: ['#1f6f7d', '#0a2e3d'], shore: '#6e5233', note: 'The pier lantern burns all dusk' },
  { id: 'blackwater',   name: 'Blackwater',    depth: 6, unlock: 9, water: ['#1d2b52', '#070f26'], shore: '#2c2c38', note: 'Sturgeon older than the town' },
];

export const SPOT_COUNT = SPOTS.length; // 6

export function spotById(id) {
  return SPOTS.find((s) => s.id === id) || SPOTS[0];
}

// The clock: one cast advances time; four hours turn dawn to night.
export function hourAt(castsToday) {
  return HOURS[Math.floor(castsToday / 6) % HOURS.length];
}

export function tideAt(castsToday) {
  return TIDES[Math.floor(castsToday / 4) % TIDES.length];
}

// The moon over the seven-day season: one phase a day, and the
// brighter the moon the bolder the night fish.
export const MOON_PHASES = ['New moon', 'Waxing crescent', 'Waxing moon',
  'First quarter', 'Waxing gibbous', 'Full moon', 'Waning moon'];
export function moonPhaseAt(day) {
  return MOON_PHASES[(Math.max(1, day) - 1) % MOON_PHASES.length];
}
