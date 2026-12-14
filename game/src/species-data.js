// species-data.js — the 24 fish of the lantern waters.
// One named species per family, each with its own temperament, the
// feeding sign it leaves on the water, depth layer, hour, lantern
// colour it answers and price. Rarity: Common to Mythic. The almanac
// is a collection you can read, not a grid of dots.

export const RARITY_TIERS = [
  { name: 'Common',    color: '#b8c4c9', weight: 46, valueMul: 1 },
  { name: 'Uncommon',  color: '#7fd08a', weight: 27, valueMul: 2 },
  { name: 'Rare',      color: '#5fb6e8', weight: 15, valueMul: 4 },
  { name: 'Epic',      color: '#b98ae8', weight: 7,  valueMul: 9 },
  { name: 'Legendary', color: '#f2b04a', weight: 3.4, valueMul: 20 },
  { name: 'Mythic',    color: '#ff6d8a', weight: 1.6, valueMul: 45 },
];

// Lantern colours the angler can burn; each species answers to one.
export const LANTERN_COLOURS = [
  { id: 'amber',  name: 'Low',    glow: '#ffb84d' },
  { id: 'jade',   name: 'Reed',   glow: '#57e6a3' },
  { id: 'violet', name: 'Violet', glow: '#b98ae8' },
  { id: 'azure',  name: 'Azure',  glow: '#57b6ff' },
  { id: 'rose',   name: 'Rose',   glow: '#ff7d9c' },
  { id: 'pearl',  name: 'Pearl',  glow: '#f4ecd8' },
];

// Six depth layers under the lantern ring, surface film to the dark.
export const DEPTH_LAYERS = [
  { layer: 1, label: '0-5 m',     name: 'Surface film' },
  { layer: 2, label: '5-15 m',    name: 'Reed shelf' },
  { layer: 3, label: '15-30 m',   name: 'Thermocline' },
  { layer: 4, label: '30-60 m',   name: 'Cold stair' },
  { layer: 5, label: '60-120 m',  name: 'Lantern deep' },
  { layer: 6, label: '120 m+',    name: 'The dark below' },
];

// Twenty-four families: body plan, palette seed, home layer, temper.
const FAMILIES = [
  { family: 'Minnow',  body: 'slim',   hue: 205, depth: 1, fight: 0.7, baseKg: 0.12 },
  { family: 'Perch',   body: 'deep',   hue: 95,  depth: 2, fight: 1.0, baseKg: 0.45 },
  { family: 'Trout',   body: 'sleek',  hue: 175, depth: 2, fight: 1.3, baseKg: 0.8 },
  { family: 'Carp',    body: 'round',  hue: 38,  depth: 3, fight: 1.1, baseKg: 1.6 },
  { family: 'Pike',    body: 'long',   hue: 130, depth: 2, fight: 1.6, baseKg: 2.2 },
  { family: 'Catfish', body: 'broad',  hue: 255, depth: 4, fight: 1.4, baseKg: 3.4 },
  { family: 'Eel',     body: 'ribbon', hue: 285, depth: 4, fight: 1.5, baseKg: 1.1 },
  { family: 'Sturgeon',body: 'armour', hue: 220, depth: 5, fight: 1.8, baseKg: 6.5 },
  { family: 'Koi',     body: 'round',  hue: 16,  depth: 2, fight: 0.9, baseKg: 1.9 },
  { family: 'Ray',     body: 'wing',   hue: 240, depth: 5, fight: 1.7, baseKg: 4.8 },
  { family: 'Lanternfish', body: 'glow', hue: 48, depth: 5, fight: 1.2, baseKg: 0.6 },
  { family: 'Leviathan', body: 'vast', hue: 340, depth: 6, fight: 2.4, baseKg: 14 },
  { family: 'Bass',    body: 'deep',   hue: 110, depth: 2, fight: 1.35, baseKg: 1.4 },
  { family: 'Salmon',  body: 'sleek',  hue: 8,   depth: 3, fight: 1.7, baseKg: 3.2 },
  { family: 'Herring', body: 'slim',   hue: 210, depth: 2, fight: 0.8, baseKg: 0.3 },
  { family: 'Cod',     body: 'broad',  hue: 70,  depth: 4, fight: 1.25, baseKg: 4.2 },
  { family: 'Mackerel',body: 'sleek',  hue: 190, depth: 2, fight: 1.45, baseKg: 0.9 },
  { family: 'Sardine', body: 'slim',   hue: 225, depth: 1, fight: 0.6, baseKg: 0.1 },
  { family: 'Halibut', body: 'wing',   hue: 150, depth: 5, fight: 1.55, baseKg: 7.5 },
  { family: 'Snapper', body: 'deep',   hue: 350, depth: 3, fight: 1.5, baseKg: 2.6 },
  { family: 'Grouper', body: 'broad',  hue: 28,  depth: 4, fight: 1.65, baseKg: 5.8 },
  { family: 'Marlin',  body: 'long',   hue: 200, depth: 3, fight: 2.2, baseKg: 18 },
  { family: 'Shark',   body: 'vast',   hue: 230, depth: 5, fight: 2.35, baseKg: 22 },
  { family: 'Oarfish', body: 'ribbon', hue: 320, depth: 6, fight: 1.9, baseKg: 9.5 },
];

// The twenty-four: form, rarity, pattern, hour, home water,
// temperament (how it fights and how long the bite window lasts)
// and feeding sign (what to watch for on the surface).
const FORMS = [
  { prefix: 'Dusk',    tier: 0, pattern: 'plain',   hour: 'dusk',  home: 'lanternpier',  temper: 'Greedy',  sign: 'surface rings' },
  { prefix: 'Reed',    tier: 0, pattern: 'stripe',  hour: 'day',   home: 'reedmarsh',    temper: 'Greedy',  sign: 'reed tremble' },
  { prefix: 'Glass',   tier: 1, pattern: 'stripe',  hour: 'dawn',  home: 'mirrorlake',   temper: 'Wary',    sign: 'shadow darts' },
  { prefix: 'Mud',     tier: 0, pattern: 'mottle',  hour: 'day',   home: 'millpond',     temper: 'Patient', sign: 'mud clouds' },
  { prefix: 'Ember',   tier: 1, pattern: 'spots',   hour: 'dusk',  home: 'harboursteps', temper: 'Bold',    sign: 'baitfish scatter' },
  { prefix: 'Velvet',  tier: 2, pattern: 'mottle',  hour: 'night', home: 'blackwater',   temper: 'Patient', sign: 'bottom bubbles' },
  { prefix: 'Frost',   tier: 1, pattern: 'plain',   hour: 'night', home: 'reedmarsh',    temper: 'Shy',     sign: 'weed sway' },
  { prefix: 'Copper',  tier: 2, pattern: 'spots',   hour: 'day',   home: 'harboursteps', temper: 'Patient', sign: 'deep rolls' },
  { prefix: 'Gilded',  tier: 3, pattern: 'stripe',  hour: 'dawn',  home: 'mirrorlake',   temper: 'Greedy',  sign: 'petal rings' },
  { prefix: 'Pale',    tier: 2, pattern: 'plain',   hour: 'dawn',  home: 'harboursteps', temper: 'Calm',    sign: 'sand ripples' },
  { prefix: 'Glow',    tier: 3, pattern: 'glow',    hour: 'night', home: 'lanternpier',  temper: 'Bold',    sign: 'light pulses' },
  { prefix: 'Firstlight', tier: 5, pattern: 'glow', hour: 'dawn',  home: 'blackwater',   temper: 'Wary',    sign: 'swell, no wind' },
  { prefix: 'Copper',  tier: 2, pattern: 'spots',   hour: 'day',   home: 'harboursteps', temper: 'Bold',    sign: 'dock shadows' },
  { prefix: 'Ember',   tier: 1, pattern: 'spots',   hour: 'dusk',  home: 'lanternpier',  temper: 'Bold',    sign: 'silver leaps' },
  { prefix: 'Pale',    tier: 0, pattern: 'plain',   hour: 'dawn',  home: 'harboursteps', temper: 'Greedy',  sign: 'surface flicker' },
  { prefix: 'Mud',     tier: 0, pattern: 'mottle',  hour: 'day',   home: 'blackwater',   temper: 'Patient', sign: 'line ticks' },
  { prefix: 'Glass',   tier: 1, pattern: 'stripe',  hour: 'day',   home: 'lanternpier',  temper: 'Greedy',  sign: 'foam streaks' },
  { prefix: 'Dusk',    tier: 0, pattern: 'plain',   hour: 'dusk',  home: 'millpond',     temper: 'Greedy',  sign: 'glitter schools' },
  { prefix: 'Velvet',  tier: 2, pattern: 'mottle',  hour: 'night', home: 'blackwater',   temper: 'Shy',     sign: 'sand sighs' },
  { prefix: 'Ember',   tier: 1, pattern: 'spots',   hour: 'dusk',  home: 'lanternpier',  temper: 'Bold',    sign: 'red flashes' },
  { prefix: 'Copper',  tier: 2, pattern: 'spots',   hour: 'day',   home: 'harboursteps', temper: 'Patient', sign: 'rock shadows' },
  { prefix: 'Gilded',  tier: 3, pattern: 'stripe',  hour: 'dusk',  home: 'lanternpier',  temper: 'Bold',    sign: 'fin cuts' },
  { prefix: 'Moonlit', tier: 4, pattern: 'spots',   hour: 'night', home: 'blackwater',   temper: 'Wary',    sign: 'gull silence' },
  { prefix: 'Moonlit', tier: 4, pattern: 'spots',   hour: 'night', home: 'blackwater',   temper: 'Shy',     sign: 'ribbon glow' },
];

function hsl(h, s, l) { return `hsl(${((h % 360) + 360) % 360} ${s}% ${l}%)`; }

// Build the 24-species almanac from the family and form tables.
export function buildSpeciesAlmanac() {
  return FAMILIES.map((fam, fi) => {
    const form = FORMS[fi];
    const tier = RARITY_TIERS[form.tier];
    const hue = fam.hue + form.tier * 14 - 20;
    const kg = +(fam.baseKg * (0.9 + form.tier * 0.18)).toFixed(2);
    return {
      id: fi,
      name: `${form.prefix} ${fam.family}`,
      family: fam.family,
      body: fam.body,
      pattern: form.pattern,
      tier: form.tier,
      tierName: tier.name,
      tierColor: tier.color,
      depth: fam.depth,
      hour: form.hour,
      temperament: form.temper,
      feedingSign: form.sign,
      tone: LANTERN_COLOURS[fi % LANTERN_COLOURS.length].id,
      homeSpot: form.home,
      fight: +(fam.fight * (0.8 + form.tier * 0.3)).toFixed(2),
      baseKg: kg,
      value: Math.round(6 * tier.valueMul * (0.6 + kg * 0.55)),
      colors: {
        body: hsl(hue, 55 + form.tier * 6, 42 + (fi % 3) * 7),
        belly: hsl(hue, 45, 78),
        fin: hsl(hue + 40, 70, 55),
        stripe: hsl(hue - 30, 65, 30),
      },
    };
  });
}

export const SPECIES = buildSpeciesAlmanac();
export const SPECIES_COUNT = SPECIES.length; // 24

// Species in the lantern-lit depth layer here, now: the layer you
// chose is the layer that bites, shallow commons straying one down.
export function speciesPoolAt(spotId, hour, toneId, depth) {
  const near = SPECIES.filter((s) =>
    (s.depth === depth || (s.tier <= 1 && s.depth === depth - 1)) &&
    (s.homeSpot === spotId || s.tier <= 2) &&
    (s.hour === hour || s.tier <= 1));
  if (near.length) return near;
  const sameDepth = SPECIES.filter((s) => Math.abs(s.depth - depth) <= 1);
  return sameDepth.length ? sameDepth : SPECIES;
}

// Weighted pick: rarity weight, boosted by matching light and home spot.
export function rollSpecies(rng, spotId, hour, toneId, depth, luck) {
  const pool = speciesPoolAt(spotId, hour, toneId, depth);
  let total = 0;
  const weights = pool.map((s) => {
    let w = RARITY_TIERS[s.tier].weight;
    if (s.tone === toneId) w *= 2.6;
    if (s.homeSpot === spotId) w *= 1.9;
    if (s.hour === hour) w *= 1.7;
    w *= 1 + luck * s.tier * 0.16;
    total += w;
    return w;
  });
  let roll = rng() * total;
  for (let i = 0; i < pool.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}
