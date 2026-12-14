// market-data.js — the daily market orders.
// Every morning the harbour buyers pin three orders to the board:
// a species they want, how many, and a 60% premium over the usual
// price for each one landed that day. Orders are seeded by the day,
// so the board is the same for everyone fishing that morning, and
// the log marks every catch that filled one.

import { SPECIES } from './species-data.js';

export const ORDER_BONUS_PCT = 60;

const BUYERS = [
  'Pell the Cook', 'The Lantern Guild', 'Widow Maren',
  'Bosun Kett', 'Mother Sable', 'Netmender Ana',
];

function seededRand(seed) {
  let s = (seed * 2654435761) % 4294967296;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// Three orders for one day: distinct species a buyer will pay over
// the odds for, quantities small enough to fill before dusk.
export function ordersForDay(day) {
  const rng = seededRand(day * 7919 + 17);
  const pool = SPECIES.filter((s) => s.tier <= 3);
  const picked = [];
  while (picked.length < 3) {
    const species = pool[Math.floor(rng() * pool.length)];
    if (picked.some((o) => o.speciesId === species.id)) continue;
    picked.push({
      speciesId: species.id,
      speciesName: species.name,
      qty: 1 + Math.floor(rng() * 2),
      bonusPct: ORDER_BONUS_PCT,
      buyer: BUYERS[Math.floor(rng() * BUYERS.length)],
    });
  }
  return picked;
}

// How many of one order today's log has already filled.
export function orderFilled(state, order) {
  return state.dayLog.filter((c) => c.name === order.speciesName).length;
}

// The open order a catch would fill, or null: the first unfilled
// order naming this species.
export function openOrderFor(state, speciesName) {
  return (state.orders || []).find((o) =>
    o.speciesName === speciesName && orderFilled(state, o) < o.qty) || null;
}
