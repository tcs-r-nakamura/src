import type { Card } from "../card/index.ts";
import type { HandHolder } from '../shared/handHolder.ts';

export interface Dealer extends HandHolder{
    hiddenCard: Card ;
}