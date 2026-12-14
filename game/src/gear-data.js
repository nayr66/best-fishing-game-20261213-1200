// gear-data.js — rods, baits and upgrades: the shop's whole stock.
// 12 rods (6 lines x 2 tiers), 12 baits (one per family they draw)
// and 24 upgrades (6 tracks x 4 ranks). Gear changes the cast, the
// lantern, the fight and the luck: the shop is a real choice.

const ROD_LINES = [
  { line: 'Willow',  cast: 1.0, control: 1.0, luck: 0.0 },
  { line: 'Ashwood', cast: 1.12, control: 1.1, luck: 0.4 },
  { line: 'Glassfibre', cast: 1.25, control: 1.22, luck: 0.9 },
  { line: 'Moonsteel', cast: 1.4, control: 1.38, luck: 1.6 },
  { line: 'Basalt',    cast: 1.18, control: 1.28, luck: 0.7 },
  { line: 'Reedglass', cast: 1.3,  control: 1.16, luck: 1.1 },
];
const ROD_TIERS = ['Warden', 'Master'];

export function buildRodCatalogue() {
  const rods = [];
  ROD_LINES.forEach((l, li) => {
    ROD_TIERS.forEach((tierName, ti) => {
      rods.push({
        id: `rod-${li}-${ti}`,
        name: `${tierName} ${l.line} Rod`,
        line: l.line,
        tier: ti,
        cast: +(l.cast + ti * 0.09).toFixed(2),
        control: +(l.control + ti * 0.1).toFixed(2),
        luck: +(l.luck + ti * 0.55).toFixed(2),
        price: Math.round(90 * Math.pow(2.6, ti) * (1 + li * 0.45)),
      });
    });
  });
  return rods;
}

const BAIT_KINDS = [
  { kind: 'Worm',      draws: 'Minnow', bite: 1.0 },
  { kind: 'Cricket',   draws: 'Perch',  bite: 1.08 },
  { kind: 'Spinner',   draws: 'Trout',  bite: 1.16 },
  { kind: 'Doughball', draws: 'Carp',   bite: 1.12 },
  { kind: 'Livebait',  draws: 'Pike',   bite: 1.24 },
  { kind: 'Glowgrub',  draws: 'Lanternfish', bite: 1.34 },
  { kind: 'Shrimp',    draws: 'Bass',     bite: 1.18 },
  { kind: 'Squidstrip',draws: 'Cod',      bite: 1.22 },
  { kind: 'Minnowrig', draws: 'Marlin',   bite: 1.3 },
  { kind: 'Crab',      draws: 'Snapper',  bite: 1.14 },
  { kind: 'Bloodworm', draws: 'Eel',      bite: 1.26 },
  { kind: 'Glowchum',  draws: 'Oarfish',  bite: 1.42 },
];
const BAIT_NAMES = ['Plain Worm', 'Fresh Cricket', 'Prime Spinner',
  'Doughball', 'Livebait', 'Glowgrub', 'Fresh Shrimp', 'Squidstrip',
  'Minnowrig', 'Royal Crab', 'Bloodworm', 'Glowchum'];

export function buildBaitCatalogue() {
  return BAIT_KINDS.map((k, ki) => ({
    id: `bait-${ki}-0`,
    name: BAIT_NAMES[ki],
    kind: k.kind,
    grade: ki % 4,
    draws: k.draws,
    bite: +(k.bite + (ki % 4) * 0.05).toFixed(2),
    luck: +((ki % 4) * 0.3).toFixed(2),
    price: Math.round(24 * (1 + ki * 0.55)),
  }));
}

const UPGRADE_TRACKS = [
  { track: 'line',    name: 'Braided Line',   blurb: 'Wider green zone on the tension bar' },
  { track: 'lantern', name: 'Lantern Array',  blurb: 'Brighter ring, rarer answers' },
  { track: 'creel',   name: 'Creel & Cart',   blurb: 'Every catch sells for more' },
  { track: 'reel',    name: 'Winch Reel',     blurb: 'Line comes in faster in the green' },
  { track: 'chart',   name: 'Depth Chart',    blurb: 'Depth layers read true at range' },
  { track: 'hull',    name: 'Harbour Ledger', blurb: 'Quests and day sales pay a premium' },
];
const UPGRADE_RANKS = ['I', 'II', 'III', 'IV'];

export function buildUpgradeCatalogue() {
  const upgrades = [];
  UPGRADE_TRACKS.forEach((t, ti) => {
    UPGRADE_RANKS.forEach((rank, ri) => {
      upgrades.push({
        id: `up-${t.track}-${ri}`,
        name: `${t.name} ${rank}`,
        track: t.track,
        rank: ri,
        blurb: t.blurb,
        price: Math.round(70 * Math.pow(2.1, ri) * (1 + ti * 0.35)),
      });
    });
  });
  return upgrades;
}

export const RODS = buildRodCatalogue();       // 12
export const BAITS = buildBaitCatalogue();     // 12
export const UPGRADES = buildUpgradeCatalogue(); // 24
export const ROD_COUNT = RODS.length;
export const BAIT_COUNT = BAITS.length;
export const UPGRADE_COUNT = UPGRADES.length;

export function rodById(id) { return RODS.find((r) => r.id === id) || RODS[0]; }
export function baitById(id) { return BAITS.find((b) => b.id === id) || BAITS[0]; }
