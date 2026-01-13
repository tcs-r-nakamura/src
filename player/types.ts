import type { HandHolder } from '../shared/handHolder.ts';

export interface Player extends HandHolder{
    name: string;
    chips: number;
    bet: number;
}