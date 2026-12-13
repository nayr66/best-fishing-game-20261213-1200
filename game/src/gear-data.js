// gear-data.js — rods, baits and upgrades: the shop's whole stock.
// 48 rods (8 lines x 6 tiers), 72 baits (12 kinds x 6 grades) and
// 72 upgrades (6 tracks x 12 ranks). Gear changes the cast, the echo,
// the fight and the luck, so the shop is a real choice, not a shelf.

const ROD_LINES = [
  { line: 'Willow',  cast: 1.0, control: 1.0, luck: 0.0 },
  { line: 'Ashwood', cast: 1.12, control: 1.1, luck: 0.4 },
  { line: 'Glassfibre', cast: 1.25, control: 1.22, luck: 0.9 },
  { line: 'Moonsteel', cast: 1.4, control: 1.38, luck: 1.6 },
  { line: 'Basalt',    cast: 1.18, control: 1.28, luck: 0.7 },
  { line: 'Reedglass', cast: 1.3,  control: 1.16, luck: 1.1 },
  { line: 'Echoiron',  cast: 1.48, control: 1.3,  luck: 1.9 },
  { line: 'Cathedral', cast: 1.58, control: 1.46, luck: 2.4 },
];
const ROD_TIERS = ['Apprentice', 'Journeyman', 'Warden', 'Master', 'Grandmaster', 'Soundforged'];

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
        price: Math.round(40 * Math.pow(2.1, ti) * (1 + li * 0.8)),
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
  { kind: 'Echochum',  draws: 'Oarfish',  bite: 1.42 },
];
const BAIT_GRADES = ['Plain', 'Fresh', 'Choice', 'Prime', 'Royal', 'Resonant'];

export function buildBaitCatalogue() {
  const baits = [];
  BAIT_KINDS.forEach((k, ki) => {
    BAIT_GRADES.forEach((grade, gi) => {
      baits.push({
        id: `bait-${ki}-${gi}`,
        name: `${grade} ${k.kind}`,
        kind: k.kind,
        grade: gi,
        draws: k.draws,
        bite: +(k.bite + gi * 0.07).toFixed(2),
        luck: +(gi * 0.3).toFixed(2),
        price: Math.round(8 * Math.pow(1.9, gi) * (1 + ki * 0.35)),
      });
    });
  });
  return baits;
}

const UPGRADE_TRACKS = [
  { track: 'line',    name: 'Braided Line',   blurb: 'Wider green zone on the tension bar' },
  { track: 'sounder', name: 'Sounder Array',  blurb: 'Sharper ping, rarer answers' },
  { track: 'creel',   name: 'Creel & Cart',   blurb: 'Every catch sells for more' },
  { track: 'reel',    name: 'Winch Reel',     blurb: 'Line comes in faster in the green' },
  { track: 'chart',   name: 'Depth Chart',    blurb: 'Echo layers read true at range' },
  { track: 'hull',    name: 'Harbour Ledger', blurb: 'Quests and day sales pay a premium' },
];
const UPGRADE_RANKS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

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
        price: Math.round(60 * Math.pow(2.3, ri) * (1 + ti * 0.4)),
      });
    });
  });
  return upgrades;
}

export const RODS = buildRodCatalogue();       // 48
export const BAITS = buildBaitCatalogue();     // 72
export const UPGRADES = buildUpgradeCatalogue(); // 72
export const ROD_COUNT = RODS.length;
export const BAIT_COUNT = BAITS.length;
export const UPGRADE_COUNT = UPGRADES.length;

export function rodById(id) { return RODS.find((r) => r.id === id) || RODS[0]; }
export function baitById(id) { return BAITS.find((b) => b.id === id) || BAITS[0]; }
