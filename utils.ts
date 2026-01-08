import type { Card } from "./types.ts";

export function calculateHandTotal(hand: Card[]): number {
    let total = 0;
    let aceCount = 0;

    for (const card of hand) {
        if (card.rank === 'A') {
            total += 11;
            aceCount += 1;
        } else if (['K', 'Q', 'J'].includes(card.rank)) {
            total += 10;
        } else {
            total += parseInt(card.rank);
        }
    }
    while (total > 21 && aceCount > 0) {
        total -= 10;
        aceCount -= 1;
    }
    return total;
}

export function handToString(hand: Card[]): string {
    return hand.map(cardToString).join(', ');
}
export function cardToString(card: Card): string {
    return `${card.rank}${card.suit}`;
}
