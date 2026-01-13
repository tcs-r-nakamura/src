import type { Dealer } from "./types.ts";

export function faceUpHiddenCard(dealer: Dealer): void {
    dealer.hand.push(dealer.hiddenCard);
  }
