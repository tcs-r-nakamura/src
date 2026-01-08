import type { Player, Card } from './types.ts';

export function placeBet(player: Player, amount: number): void {
    if (amount > player.chips) {
        throw new Error("チップが足りません。");
    }
    player.bet += amount;
    player.chips -= amount;
}
