// quests-data.js — the 36 quests pinned to the harbour board.
// Twelve patrons, three commissions each: catch counts, species
// hunts, perfect hooks, streaks, deep marks, weight and day value.
// Every quest is a real row the log tracks and pays in coins.

const PATRONS = [
  'Widow Maren', 'Old Tam the Ferryman', 'Sister Brine', 'Captain Ysolde',
  'The Lantern Guild', 'Pell the Cook', 'Mother Sable', 'The Tide Warden',
  'Chartmaker Ivo', 'Netmender Ana', 'The Lantern Choir', 'Bosun Kett',
];

const QUEST_SHAPES = [
  { shape: 'count',    text: (n) => `Land ${n} fish in total`,           goal: (i) => 10 + i * 18 },
  { shape: 'species',  text: (n) => `Record ${n} different species`,     goal: (i) => Math.min(24, 4 + i * 4) },
  { shape: 'rare',     text: (n) => `Land ${n} Rare or better fish`,     goal: (i) => 2 + i * 3 },
  { shape: 'weight',   text: (n) => `Land a fish of ${n} kg or more`,    goal: (i) => 3 + i * 4 },
  { shape: 'dayvalue', text: (n) => `One day's catch worth ${n} coins`,  goal: (i) => 150 + i * 220 },
  { shape: 'spots',    text: (n) => `Fish ${n} different waters`,        goal: (i) => Math.min(6, 2 + i) },
  { shape: 'perfect',  text: (n) => `Hook ${n} perfect bites`,           goal: (i) => 3 + i * 4 },
  { shape: 'streak',   text: (n) => `Land ${n} fish without a snap`,     goal: (i) => 3 + i },
  { shape: 'mythic',   text: (n) => `Land ${n} Legendary or Mythic fish`, goal: (i) => 2 + i * 3 },
  { shape: 'coins',    text: (n) => `Earn ${n} coins from the shop`,     goal: (i) => 400 + i * 1200 },
  { shape: 'night',    text: (n) => `Land ${n} fish after dark`,         goal: (i) => 2 + i * 2 },
  { shape: 'deep',    text: (n) => `Land ${n} fish from the lantern deep`,  goal: (i) => Math.min(5, 1 + i) },
];

export function buildQuestBoard() {
  const quests = [];
  // Round-robin by patron so the board's first page shows twelve
  // different faces, not one patron's whole list.
  for (let qi = 0; qi < 3; qi++) {
    PATRONS.forEach((patron, pi) => {
      const shape = QUEST_SHAPES[(pi * 5 + qi * 4) % QUEST_SHAPES.length];
      const goal = shape.goal(qi + Math.floor(pi / 3));
      quests.push({
        id: `quest-${pi}-${qi}`,
        patron,
        shape: shape.shape,
        title: shape.text(goal),
        goal,
        reward: Math.round(60 + pi * 18 + qi * 55),
        level: 1 + qi * 3 + Math.floor(pi / 4),
      });
    });
  }
  return quests;
}

export const QUESTS = buildQuestBoard(); // 36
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
    case 'deep': return t.deepCaught || 0;
    default: return 0;
  }
}
