import type { Card } from './types.ts';
import type { Player } from '../player/types.ts';
import type { Dealer } from '../dealer/types.ts';
import type { HandHolder } from '../shared/handHolder.ts';

export function dealCards(deck: Card[], player: Player, dealer: Dealer): Card[] {
  const deckCopy = [...deck];

  player.hand.push(deckCopy.pop()!, deckCopy.pop()!);
  dealer.hand.push(deckCopy.pop()!);
  dealer.hiddenCard = deckCopy.pop()!;

  return deckCopy;
}

  export function hit(target: HandHolder, card: Card): void {
        target.hand.push(card);
    }