import type { Card, RankLabel, RankValue, Suit} from "./types.ts";

  const suits: Suit[] = ['♠', '♥', '♦', '♣'];
  const RANKS: [RankLabel, RankValue][] = [
  ['A', 1],
  ['2', 2],
  ['3', 3],
  ['4', 4],
  ['5', 5],
  ['6', 6],
  ['7', 7],
  ['8', 8],
  ['9', 9],
  ['10', 10],
  ['J', 10],
  ['Q', 10],
  ['K', 10],
] as const;

export function createDeck(): Card[] {
  const deck: Card[] = [];

  for (const suit of suits) {
    for (const [label, value] of RANKS) {
      deck.push({ suit, label, value });
    }
  }

  return deck;
}

export function shuffleDeck(deck: Card[]): Card[] {
  const shuffledDeck = [...deck];

  for (let i = shuffledDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
  }
  return shuffledDeck;
}



