import type { Card } from "./types.ts";

export function calculateHandTotal(hand: Card[]): number {
    let total = 0;
    let aceCount = 0;

       for (const card of hand) {
        total += card.value;

        if (card.label === 'A') {
            aceCount += 1;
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
    return `${card.label}${card.suit}`;
}
