export type Suit = '♠' | '♥' | '♦' | '♣';
export type RankLabel = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';
export type RankValue = | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface Card {
    suit: Suit;
    label: RankLabel;
    value: RankValue
}