export type Habit = { k: string; /** below zero is younger */ years: number };
export type CoronaHandle = { set(habits: Habit[]): void; focus(k: string | null): void; flare(): void; replay(): void };
export type Sport = 'ride' | 'run' | 'swim' | 'strength';
/** Minutes after midnight. from is below 0 before midnight, bed is over 1440 after it. */
export type SkyDay = { from: number; wake: number; bed: number; sessions?: { start: number; min: number; title: string; sport: Sport }[] };
/** Dates are YYYY-MM-DD */
export type MonthDay = { done?: number; plan?: number; sport?: Sport; tag?: string };
export type Tab = { k: string; name: string; /** a 24px outline path */ icon: string; href?: string };
export declare const Switchback: {
  corona(canvas: HTMLCanvasElement, options: { habits: Habit[]; calm: boolean; onTap(k: string | null): void }): CoronaHandle;
  trail(el: HTMLElement, values: { sleep: number | null; ready: number | null; load: number | null }): void;
  say(el: HTMLElement, text: string): void;
  sky(el: HTMLElement, options: { date: string; minute?: number; day(date: string): SkyDay }): { go(date: string, minute?: number): void };
  month(el: HTMLElement, options: { /** YYYY-MM */ month: string; today?: string; days?: Record<string, MonthDay>; span?: [string, string]; onPick?(from: string, to: string): void }): { show(month: string): void; pick(from: string, to: string): void };
  nav(el: HTMLElement, options: { tabs: Tab[]; current: string | null; onGo?(k: string): void }): { set(k: string | null): void };
  number(el: HTMLElement, text: string): void;
};
