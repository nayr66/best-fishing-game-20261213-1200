// quests-data.js — the 240 quests pinned to the harbour board.
// Sixteen patrons, fifteen commissions each: catch counts, species
// hunts, echo pings, deep-layer marks, weight, tours and day value.
// Every quest is a real row the log tracks and pays in coins.

const PATRONS = [
  'Widow Maren', 'Old Tam the Ferryman', 'Sister Brine', 'Captain Ysolde',
  'The Sounder Guild', 'Pell the Cook', 'Mother Sable', 'The Tide Warden',
  'Chartmaker Ivo', 'Netmender Ana', 'The Echo Choir', 'Bosun Kett',
  'Saltwife Rua', 'The Depth Cartel', 'Pilot Fen', 'Abbess of the Deep',
];

const QUEST_SHAPES = [
  { shape: 'count',    text: (n) => `Land ${n} fish in total`,           goal: (i) => 5 + i * 6 },
  { shape: 'species',  text: (n) => `Record ${n} different species`,     goal: (i) => 3 + i * 3 },
  { shape: 'rare',     text: (n) => `Land ${n} Rare or better fish`,     goal: (i) => 1 + i },
  { shape: 'weight',   text: (n) => `Land a fish of ${n} kg or more`,    goal: (i) => 1 + i * 2 },
  { shape: 'dayvalue', text: (n) => `One day's catch worth ${n} coins`,  goal: (i) => 120 + i * 160 },
  { shape: 'spots',    text: (n) => `Fish ${n} different spots`,         goal: (i) => 2 + i },
  { shape: 'perfect',  text: (n) => `Hook ${n} perfect bites`,           goal: (i) => 2 + i * 2 },
  { shape: 'streak',   text: (n) => `Land ${n} fish without a snap`,     goal: (i) => 3 + i },
  { shape: 'mythic',   text: (n) => `Land ${n} Legendary or Mythic fish`, goal: (i) => 1 + Math.floor(i / 2) },
  { shape: 'coins',    text: (n) => `Earn ${n} coins from the shop`,     goal: (i) => 200 + i * 300 },
  { shape: 'night',    text: (n) => `Land ${n} fish after dark`,         goal: (i) => 2 + i * 2 },
  { shape: 'tone',    text: (n) => `Land ${n} ping-tone fish`, goal: (i) => 2 + i * 2 },
  { shape: 'pings',   text: (n) => `Ping the water ${n} times`,         goal: (i) => 6 + i * 4 },
  { shape: 'deep',    text: (n) => `Land ${n} fish from the echo deep`,  goal: (i) => 1 + i },
  { shape: 'layers',  text: (n) => `Record species in ${n} echo layers`, goal: (i) => 2 + Math.floor(i / 4) },
];

export function buildQuestBoard() {
  const quests = [];
  PATRONS.forEach((patron, pi) => {
    QUEST_SHAPES.forEach((q, qi) => {
      const goal = q.goal(qi + Math.floor(pi / 2));
      quests.push({
        id: `quest-${pi}-${qi}`,
        patron,
        shape: q.shape,
        title: q.text(goal),
        goal,
        reward: Math.round(50 + pi * 35 + qi * 28),
        level: 1 + Math.floor((pi * 15 + qi) / 12),
      });
    });
  });
  return quests;
}

export const QUESTS = buildQuestBoard(); // 240
export const QUEST_COUNT = QUESTS.length;

// Progress of one quest against the angler's lifetime tallies.
export function questProgress(quest, tallies) {
  const t = tallies || {};
  switch (quest.shape) {
    case 'count': return t.caught || 0;
    case 'species': return t.speciesSeen || 0;
    case 'rare': return t.rarePlus || 0;
    case 'weight': return Math.floor(t.heaviestKg || 0);
    case 'dayvalue': return t.bestDayValue || 0;
    case 'spots': return t.spotsFished || 0;
    case 'perfect': return t.perfectHooks || 0;
    case 'streak': return t.bestStreak || 0;
    case 'mythic': return t.legendaryPlus || 0;
    case 'coins': return t.coinsEarned || 0;
    case 'night': return t.nightCaught || 0;
    case 'tone': return t.toneCaught || 0;
    case 'pings': return t.echoPings || 0;
    case 'deep': return t.deepCaught || 0;
    case 'layers': return t.layersSeen || 0;
    default: return 0;
  }
}
