export type Habit = { k: string; /** below zero is younger */ years: number };
export type CoronaHandle = { set(habits: Habit[]): void; focus(k: string | null): void; flare(): void; replay(): void };
export declare const Switchback: {
  corona(canvas: HTMLCanvasElement, options: { habits: Habit[]; calm: boolean; onTap(k: string | null): void }): CoronaHandle;
  trail(el: HTMLElement, values: { sleep: number | null; ready: number | null; load: number | null }): void;
  say(el: HTMLElement, text: string): void;
};
