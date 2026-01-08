import type { Card, Rank, Suit, Player, Dealer} from "./types.ts";

export function createDeck(): Card[] {
  const suits: Suit[] = ['♠', '♥', '♦', '♣'];
  const ranks: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const deck: Card[] = [];
    for (const suit of suits) {
     for (const rank of ranks) {
        deck.push({ suit, rank });
        }
    }
  return deck;
}

export function shuffleDeck(deck: Card[]): Card[] {
    const shuffledDeck = [...deck];

    for (let i = shuffledDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
    }
    return shuffledDeck;
}

export function dealCards(deck: Card[], player: Player, dealer: Dealer): Card[] {
    const deckCopy = [...deck];

    player.hand.push(deckCopy.pop()!, deckCopy.pop()!);
    dealer.hand.push(deckCopy.pop()!);
    dealer.hiddenCard = deckCopy.pop()!;

    return deckCopy; 
}

