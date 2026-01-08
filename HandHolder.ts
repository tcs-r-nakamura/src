import type { Card } from "./types.ts";

export class HandHolder {
    hand: Card[];
    constructor(hand?: Card[] = []) {
        if (hand) {
            this.hand = hand;
        }