export type Suit = '♠' | '♥' | '♦' | '♣';
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

export interface Card {
  suit: Suit;
  rank: Rank;
}

export interface Player extends HandHolder {
    name: string;
    chips: number;
    bet: number;
}

export interface Dealer extends HandHolder {
    hiddenCard: Card | null;
}

export interface HandHolder {
    hand: Card[];
}
