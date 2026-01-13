import { ask, closeInputInterface } from '../ui/index.ts';
import { createDeck, shuffleDeck, dealCards, calculateHandTotal, handToString, cardToString, hit } from '../card/index.ts';
import { placeBet, chipsCount } from '../player/index.ts';
import { faceUpHiddenCard } from '../dealer/index.ts';
import type { Dealer } from '../dealer/index.ts';
import type { Player } from '../player/index.ts';

function showRoundEnd(player: Player): void {
    console.log(`ラウンド終了。あなたのチップ: ${player.chips}枚`);
}

function endRound(player: Player): void {
    showRoundEnd(player);
    closeInputInterface();
}

export async function playRound() {
    console.log("ブラックジャックへようこそ！");

    const playername = await ask("プレイヤーの名前を入力してください: ");
    const player: Player = { name: playername, hand: [], chips: 100, bet: 0 };

    const deck = shuffleDeck(createDeck());

    const dealerHiddenCard = deck.pop();
    if (!dealerHiddenCard) throw new Error("デッキにカードが足りません");
    const dealer: Dealer = { hand: [], hiddenCard: dealerHiddenCard };

    console.log(`こんにちは、${player.name}さん！あなたはチップを${player.chips}枚所有しています。`);

    const betInput = await ask("ベットするチップの枚数を入力してください: ");
    const bet = parseInt(betInput);
    if (isNaN(bet) || bet <= 0) {
        console.log("正しいベット額を入力してください");
        closeInputInterface();
        return;
    }
    placeBet(player, bet);

    console.log(`${player.name}さんは${player.bet}枚ベットしました。残りのチップ: ${player.chips}枚`);

    let currentDeck = dealCards(deck, player, dealer);

    console.log("あなたの手札:", handToString(player.hand));
    console.log("ディーラーの表向きカード:", handToString(dealer.hand));

    console.log("ブラックジャックを開始します！");
    let playerTotal = calculateHandTotal(player.hand);

    if (player.hand.length === 2 && playerTotal === 21) {
        chipsCount(player, "blackjack");
        console.log("ブラックジャックです！");
        endRound(player);
        return;
    }

    let playerTurn = true;
    while (playerTurn) {
        playerTotal = calculateHandTotal(player.hand);
        console.log(`あなたの手札: ${handToString(player.hand)} (合計点数: ${playerTotal})`);

        if (playerTotal >= 21) break;

        const action = await ask("ヒットしますか？スタンドしますか？ (h/s): ");
        if (action === "h") {
            const newCard = currentDeck.pop();
            if (!newCard) throw new Error("デッキにカードが足りません");
            hit(player, newCard);
            console.log(`新しいカード: ${cardToString(newCard)}`);
        } else if (action === "s") {
            playerTurn = false;
        } else {
            console.log("無効な入力です。'h'または's'を入力してください。");
        }
    }

    if (playerTotal > 21) {
        console.log("バーストしました！ディーラーの勝ちです。");
        chipsCount(player, "lose");
        endRound(player);
        return;
    }

    console.log("ディーラーのターンです。");
    faceUpHiddenCard(dealer);
    let dealerTotal = calculateHandTotal(dealer.hand);
    console.log(`ディーラーの手札: ${handToString(dealer.hand)} (合計点数: ${dealerTotal})`);

    while (dealerTotal < 17) {
        const newCard = currentDeck.pop();
        if (!newCard) throw new Error("デッキにカードが足りません");
        hit(dealer, newCard);
        dealerTotal = calculateHandTotal(dealer.hand);
        console.log(`ディーラーの新しい手札: ${handToString(dealer.hand)} (合計点数: ${dealerTotal})`);
    }

    console.log(`最終結果: プレイヤー ${playerTotal} vs ディーラー ${dealerTotal}`);
    if (dealerTotal > 21 || playerTotal > dealerTotal) {
        chipsCount(player, "win");
        console.log("あなたの勝ちです！");
    } else if (playerTotal === dealerTotal) {
        chipsCount(player, "push");
        console.log("引き分けです。ベットは戻ります。");
    } else {
        chipsCount(player, "lose");
        console.log("ディーラーの勝ちです。ベットを失いました。");
    }

    endRound(player);
}
