import type { Player } from "./types";

export function chipsCount(player: Player, result: "win" | "lose" | "push" | "blackjack") :void{
    switch (result) {
        case "win":
            player.chips += player.bet * 2;
            break;
        case "lose":    
            break;
        case "push":
            player.chips += player.bet;
            break;
        case "blackjack":
            player.chips += player.bet * 2.5;
            break;
    }
    player.bet = 0;
}