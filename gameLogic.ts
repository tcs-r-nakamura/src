import readline from 'node:readline';
import { createDeck, shuffleDeck, dealCards } from './deck.ts';
import { placeBet } from './player.ts';
import { faceUpHiddenCard } from './dealer.ts';
import { hit } from './his.ts';
import { calculateHandTotal, handToString } from './utils.ts';
import type { Player, Dealer, Card } from './types.ts';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question: string): Promise<string> {
    return new Promise((resolve) => rl.question(question, resolve));
}

export async function playlound() {
    console.log("ブラックジャックへようこそ！");

    const playername = await ask("プレイヤーの名前を入力してください: ");
    const player : Player = { name: playername, hand: [], chips: 100, bet: 0 };
    const dealer : Dealer = { hand: [], hiddenCard: null };

    const deck = shuffleDeck(createDeck());

    console.log(`こんにちは、${player.name}さん！あなたはチップを${player.chips}枚所有しています。`);   

    let currentDeck = dealCards(deck, player, dealer);

    console.log("あなたの手札:", handToString(player.hand));
    console.log("ディーラーの表向きカード:", handToString(dealer.hand));

    const betInput = await ask("ベットするチップの枚数を入力してください: ");
    
    const betAmount = placeBet(player, parseInt(betInput));
    console.log(`${player.name}さんは${player.bet}枚ベットしました。残りのチップ: ${player.chips}枚`);

    console.log("ブラックジャックを開始します！");
    let playerTurn = true;
    
    while (playerTurn) {
        const playerTotal = calculateHandTotal(player.hand);
        console.log(`あなたの手札: ${handToString(player.hand)} (合計点数: ${playerTotal})`);
            if (calculateHandTotal(player.hand) >= 21) {
                break;
            }

        const action = await ask("ヒットしますか？スタンドしますか？ (h/s): ");

        if (action === "h") {
            const newCard = currentDeck.pop();
            if (newCard) {
                hit(player, newCard);
            }
            console.log(`新しいカード: ${newCard}`);
        } else if (action === "s") {
            playerTurn = false;
        } else {
            console.log("無効な入力です。'h'または's'を入力してください。");
        }
    }

    if (calculateHandTotal(player.hand) > 21) {
        console.log("バーストしました！ディーラーの勝ちです。");
        rl.close();
        return;
    }
    const playerTotal = calculateHandTotal(player.hand);
        console.log(`あなたの手札: ${handToString(player.hand)} (合計点数: ${playerTotal})`);
        
        console.log("ディーラーのターンです。");
        faceUpHiddenCard(dealer);
        console.log(`ディーラーの手札: ${handToString(dealer.hand)} (合計点数: ${calculateHandTotal(dealer.hand)})`);
        let dealerTotal = calculateHandTotal(dealer.hand);
        while (dealerTotal < 17) {
            const newCard = currentDeck.pop();
            if (newCard) {
                hit(dealer, newCard);
            }
            dealerTotal = calculateHandTotal(dealer.hand);
            console.log(`ディーラーの新しい手札: ${handToString(dealer.hand)} (合計点数: ${dealerTotal})`);
        }
        console.log(`最終結果: プレイヤー ${playerTotal} vs ディーラー ${dealerTotal}`);
    if (dealerTotal > 21 || playerTotal > dealerTotal) {
        console.log("あなたの勝ちです！");
        player.chips += player.bet * 2;
    } else if (playerTotal === dealerTotal) {
        console.log("引き分けです。ベットは戻ります。");
        player.chips += player.bet;
    } else {
        console.log("ディーラーの勝ちです。ベットを失いました。");
    }

    console.log(`ラウンド終了。あなたのチップ: ${player.chips}枚`);
    rl.close();
}
   