// species-data.js — the 624 fish of the sounding waters.
// Twenty-four families, twenty-six forms each. Every form is a real,
// catchable species with its own colours, size, echo depth layer, hour,
// ping tone it answers and price. Rarity: Common to Mythic, six tiers.

export const RARITY_TIERS = [
  { name: 'Common',    color: '#b8c4c9', weight: 46, valueMul: 1 },
  { name: 'Uncommon',  color: '#7fd08a', weight: 27, valueMul: 2 },
  { name: 'Rare',      color: '#5fb6e8', weight: 15, valueMul: 4 },
  { name: 'Epic',      color: '#b98ae8', weight: 7,  valueMul: 9 },
  { name: 'Legendary', color: '#f2b04a', weight: 3.4, valueMul: 20 },
  { name: 'Mythic',    color: '#ff6d8a', weight: 1.6, valueMul: 45 },
];

// Echo tones the sounder can ping; each species answers to one tone.
export const ECHO_TONES = [
  { id: 'amber',  name: 'Low',    glow: '#ffb84d' },
  { id: 'jade',   name: 'Reed',   glow: '#57e6a3' },
  { id: 'violet', name: 'Violet', glow: '#b98ae8' },
  { id: 'azure',  name: 'Azure',  glow: '#57b6ff' },
  { id: 'rose',   name: 'Rose',   glow: '#ff7d9c' },
  { id: 'pearl',  name: 'Pearl',  glow: '#f4ecd8' },
];

// Six echo depth layers: the cross-section the ping reads, top to abyss.
export const ECHO_LAYERS = [
  { layer: 1, label: '0-5 m',     name: 'Surface film' },
  { layer: 2, label: '5-15 m',    name: 'Reed shelf' },
  { layer: 3, label: '15-30 m',   name: 'Thermocline' },
  { layer: 4, label: '30-60 m',   name: 'Cold stair' },
  { layer: 5, label: '60-120 m',  name: 'Echo deep' },
  { layer: 6, label: '120 m+',    name: 'The sounding' },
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

// Twenty-six forms per family: prefix, rarity step, pattern, hour.
const FORMS = [
  { prefix: 'Dusk',    tier: 0, pattern: 'plain',   hour: 'dusk' },
  { prefix: 'Pale',    tier: 0, pattern: 'plain',   hour: 'dawn' },
  { prefix: 'Reed',    tier: 0, pattern: 'stripe',  hour: 'day' },
  { prefix: 'Mud',     tier: 0, pattern: 'mottle',  hour: 'day' },
  { prefix: 'Glass',   tier: 1, pattern: 'stripe',  hour: 'dawn' },
  { prefix: 'Ember',   tier: 1, pattern: 'spots',   hour: 'dusk' },
  { prefix: 'Frost',   tier: 1, pattern: 'plain',   hour: 'night' },
  { prefix: 'Copper',  tier: 2, pattern: 'spots',   hour: 'day' },
  { prefix: 'Velvet',  tier: 2, pattern: 'mottle',  hour: 'night' },
  { prefix: 'Gilded',  tier: 3, pattern: 'stripe',  hour: 'dusk' },
  { prefix: 'Moonlit', tier: 4, pattern: 'spots',   hour: 'night' },
  { prefix: 'Firstlight', tier: 5, pattern: 'glow', hour: 'dawn' },
  { prefix: 'Silt',    tier: 0, pattern: 'mottle',  hour: 'day' },
  { prefix: 'Drift',   tier: 0, pattern: 'plain',   hour: 'dawn' },
  { prefix: 'Brine',   tier: 0, pattern: 'stripe',  hour: 'dusk' },
  { prefix: 'Shallow', tier: 0, pattern: 'plain',   hour: 'day' },
  { prefix: 'Signal',  tier: 1, pattern: 'stripe',  hour: 'dusk' },
  { prefix: 'Current', tier: 1, pattern: 'spots',   hour: 'day' },
  { prefix: 'Harbour', tier: 1, pattern: 'mottle',  hour: 'dawn' },
  { prefix: 'Basalt',  tier: 2, pattern: 'mottle',  hour: 'night' },
  { prefix: 'Echo',    tier: 2, pattern: 'stripe',  hour: 'dusk' },
  { prefix: 'Sonar',   tier: 2, pattern: 'spots',   hour: 'night' },
  { prefix: 'Abyssal', tier: 3, pattern: 'glow',    hour: 'night' },
  { prefix: 'Crowned', tier: 3, pattern: 'stripe',  hour: 'dawn' },
  { prefix: 'Resonant',tier: 4, pattern: 'glow',    hour: 'night' },
  { prefix: 'Cathedral',tier: 5, pattern: 'glow',   hour: 'dawn' },
];

const SPOT_AFFINITY = ['millpond', 'reedmarsh', 'stonebridge', 'willowbend',
  'harboursteps', 'kelpbeds', 'sunkenchapel', 'tidalflats', 'mirrorlake',
  'blackwater', 'soundpier', 'openreach', 'echoflats', 'sonarsteps',
  'thermocline', 'coldstair', 'resonancebay', 'cathedraldeep', 'signalmarsh',
  'basaltpool', 'currentgate', 'abyssledge', 'pingharbour', 'lastsounding'];

function hsl(h, s, l) { return `hsl(${((h % 360) + 360) % 360} ${s}% ${l}%)`; }

// Build the full 624-species almanac from the family and form tables.
export function buildSpeciesAlmanac() {
  const species = [];
  FAMILIES.forEach((fam, fi) => {
    FORMS.forEach((form, fo) => {
      const tier = RARITY_TIERS[form.tier];
      const hue = fam.hue + fo * 9 - 40;
      const kg = +(fam.baseKg * (0.7 + fo * 0.22)).toFixed(2);
      species.push({
        id: fi * 26 + fo,
        name: `${form.prefix} ${fam.family}`,
        family: fam.family,
        body: fam.body,
        pattern: form.pattern,
        tier: form.tier,
        tierName: tier.name,
        tierColor: tier.color,
        depth: Math.min(6, fam.depth + (fo > 8 ? 1 : 0)),
        hour: form.hour,
        tone: ECHO_TONES[(fi + fo) % ECHO_TONES.length].id,
        homeSpot: SPOT_AFFINITY[(fi * 5 + fo * 7) % SPOT_AFFINITY.length],
        fight: +(fam.fight * (0.8 + form.tier * 0.35)).toFixed(2),
        baseKg: kg,
        value: Math.round(6 * tier.valueMul * (0.6 + kg * 0.55)),
        colors: {
          body: hsl(hue, 55 + form.tier * 6, 42 + (fo % 3) * 7),
          belly: hsl(hue, 45, 78),
          fin: hsl(hue + 40, 70, 55),
          stripe: hsl(hue - 30, 65, 30),
        },
      });
    });
  });
  return species;
}

export const SPECIES = buildSpeciesAlmanac();
export const SPECIES_COUNT = SPECIES.length; // 624

// Species in the pinged echo layer here, now: the layer you marked is
// the layer that bites, with shallow commons straying one layer down.
export function speciesPoolAt(spotId, hour, toneId, depth) {
  return SPECIES.filter((s) =>
    (s.depth === depth || (s.tier <= 1 && s.depth === depth - 1)) &&
    (s.homeSpot === spotId || s.tier <= 2) &&
    (s.hour === hour || s.tier <= 1));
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
