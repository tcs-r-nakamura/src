import type { Card, HandHolder } from './types.ts';

export function hit(target: HandHolder, card: Card): void {
    target.hand.push(card);
}
