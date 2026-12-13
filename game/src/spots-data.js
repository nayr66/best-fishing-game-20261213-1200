// spots-data.js — the twelve fishing spots of GLOAMLINE.
// Each spot has its own sky, water, depth and unlock level; the hour and
// the tide clock shift which species answer at each one.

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

// Twelve spots, shallow millpond to the open reach where leviathans turn.
export const SPOTS = [
  { id: 'millpond',     name: 'Millpond',      depth: 2, unlock: 1,  water: ['#2e6f8e', '#123c52'], shore: '#5a4632', note: 'Still water, patient minnows' },
  { id: 'reedmarsh',    name: 'Reed Marsh',    depth: 2, unlock: 1,  water: ['#3a7d6b', '#173f36'], shore: '#4d5a33', note: 'Perch hide in the reed beds' },
  { id: 'stonebridge',  name: 'Stone Bridge',  depth: 3, unlock: 2,  water: ['#35648f', '#16324d'], shore: '#6b6f78', note: 'Trout hold under the arch' },
  { id: 'willowbend',   name: 'Willow Bend',   depth: 3, unlock: 3,  water: ['#2f7a7d', '#123f42'], shore: '#47603a', note: 'Carp rise at first light' },
  { id: 'harboursteps', name: 'Harbour Steps', depth: 4, unlock: 4,  water: ['#2b5f8f', '#102f4a'], shore: '#5d5648', note: 'Pike patrol the moored boats' },
  { id: 'kelpbeds',     name: 'Kelp Beds',     depth: 4, unlock: 5,  water: ['#256b63', '#0d3833'], shore: '#3f5a3a', note: 'Catfish root in the kelp' },
  { id: 'sunkenchapel', name: 'Sunken Chapel', depth: 5, unlock: 6,  water: ['#3a4f8f', '#171f45'], shore: '#565064', note: 'Eels coil round the bell' },
  { id: 'tidalflats',   name: 'Tidal Flats',   depth: 3, unlock: 7,  water: ['#4a8fa8', '#1d4a5e'], shore: '#8a7a58', note: 'Rays glide the flooding flats' },
  { id: 'mirrorlake',   name: 'Mirror Lake',   depth: 4, unlock: 8,  water: ['#5a7fc8', '#24386e'], shore: '#4a5a6e', note: 'Koi worth a small fortune' },
  { id: 'blackwater',   name: 'Blackwater',    depth: 6, unlock: 10, water: ['#1d2b52', '#070f26'], shore: '#2c2c38', note: 'Sturgeon older than the town' },
  { id: 'lanternpier',  name: 'Lantern Pier',  depth: 5, unlock: 12, water: ['#274b7d', '#0d2140'], shore: '#6e5233', note: 'Lanternfish answer lantern light' },
  { id: 'openreach',    name: 'The Open Reach', depth: 6, unlock: 15, water: ['#1b3a6e', '#050f28'], shore: '#3a3f52', note: 'Leviathans turn in the deep' },
];

export const SPOT_COUNT = SPOTS.length; // 12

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
