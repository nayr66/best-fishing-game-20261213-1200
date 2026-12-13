// spots-data.js — the twenty-four waters of SOUNDLINE.
// Each water has its own sky, colour, echo depth and unlock level; the
// hour and tide clocks shift which schools the ping finds there.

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

// Twenty-four waters, shallow millpond to the last sounding.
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
  { id: 'soundpier',    name: 'Sounding Pier', depth: 5, unlock: 12, water: ['#1f6f7d', '#0a2e3d'], shore: '#6e5233', note: 'The sounder mast hums at dusk' },
  { id: 'openreach',    name: 'The Open Reach', depth: 6, unlock: 15, water: ['#1b3a6e', '#050f28'], shore: '#3a3f52', note: 'Leviathans turn in the deep' },
  { id: 'echoflats',    name: 'Echo Flats',    depth: 3, unlock: 3,  water: ['#3a9d8f', '#174f4a'], shore: '#7a7a52', note: 'Pings come back doubled here' },
  { id: 'sonarsteps',   name: 'Sonar Steps',   depth: 4, unlock: 5,  water: ['#2b7f9e', '#123a52'], shore: '#5d6468', note: 'Stone steps down to cold water' },
  { id: 'thermocline',  name: 'Thermocline',   depth: 4, unlock: 7,  water: ['#2e6fb8', '#142f5e'], shore: '#4a5a6e', note: 'Warm skin over a cold stair' },
  { id: 'coldstair',    name: 'Cold Stair',    depth: 5, unlock: 9,  water: ['#2456a8', '#0d2450'], shore: '#3f4a5e', note: 'Cod hold on the fourth step' },
  { id: 'resonancebay', name: 'Resonance Bay', depth: 5, unlock: 11, water: ['#1f7a8c', '#0b3648'], shore: '#5e5240', note: 'The whole bay rings like a bell' },
  { id: 'cathedraldeep',name: 'Cathedral Deep',depth: 6, unlock: 14, water: ['#1c3f7d', '#081a3d'], shore: '#46405e', note: 'Oarfish drift the nave below' },
  { id: 'signalmarsh',  name: 'Signal Marsh',  depth: 2, unlock: 2,  water: ['#4a9d7d', '#1d4f3a'], shore: '#55663a', note: 'Reeds tap out the shallows' },
  { id: 'basaltpool',   name: 'Basalt Pool',   depth: 4, unlock: 6,  water: ['#33547d', '#152a47'], shore: '#2e2e38', note: 'Black columns, bright perch' },
  { id: 'currentgate',  name: 'Current Gate',  depth: 5, unlock: 10, water: ['#1f6fa8', '#0d3358'], shore: '#4e5a66', note: 'Marlin ride the gate current' },
  { id: 'abyssledge',   name: 'Abyss Ledge',   depth: 6, unlock: 16, water: ['#162f66', '#050f2e'], shore: '#33384a', note: 'Sharks patrol the ledge shadow' },
  { id: 'pingharbour',  name: 'Ping Harbour',  depth: 4, unlock: 8,  water: ['#2b7d8f', '#103d4a'], shore: '#66583f', note: 'Every hull answers the sounder' },
  { id: 'lastsounding', name: 'Last Sounding', depth: 6, unlock: 18, water: ['#122a5e', '#030a24'], shore: '#2a2f45', note: 'No echo has found the bottom' },
];

export const SPOT_COUNT = SPOTS.length; // 24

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
