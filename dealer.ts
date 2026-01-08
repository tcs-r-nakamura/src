import type { Dealer, Card } from "./types.ts";

export function faceUpHiddenCard(dealer: Dealer): void {
    if (dealer.hiddenCard) {
        dealer.hand.push(dealer.hiddenCard);
        dealer.hiddenCard = null;
    }
}
