import { ANCHOR_COLUMNS, ANCHOR_ROWS } from './anchor';
import { resolvePadAxis, snapPadAxis } from './dial-pad';
import { roundValue } from './numeric';
import { DialStore, type ControlMeta, type DialValue } from './store/DialStore';

/** A control and the panel whose value it changes. */
export type RandomizeRow = { panelId: string; control: ControlMeta };

/**
 * Whether folders show the dice. A function runs the roll itself and gets the
 * folder's title, so a host can record the roll as one step of its undo.
 */
export type Dice = boolean | ((title: string, roll: () => void) => void);

const COLORS = ['#ffb19a', '#7ad8ec', '#bdb0fb', '#fbc165'];

const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

/** A value on one of the steps between `min` and `max`. */
function sample(min: number, max: number, step: number): number {
  const steps = Math.floor((max - min) / step + 1e-9);
  return roundValue(min + Math.floor(Math.random() * (steps + 1)) * step, step, min, max);
}

/** The controls the dice changes: not text, images, backgrounds, lists, actions or animations. */
function canRandomize(control: ControlMeta): boolean {
  switch (control.type) {
    case 'slider': case 'toggle': case 'color': case 'pad': case 'anchor': return true;
    case 'select': return !control.multiple && !!control.options?.length;
    default: return false;
  }
}

/** A value inside the control's own range or options. */
export function randomValue(control: ControlMeta): DialValue | undefined {
  switch (control.type) {
    case 'slider': return sample(control.min ?? 0, control.max ?? 1, control.step || 0.01);
    case 'toggle': return Math.random() < 0.5;
    case 'color': return pick(COLORS);
    case 'anchor': return { x: pick(ANCHOR_COLUMNS), y: pick(ANCHOR_ROWS) };
    case 'pad': {
      const x = resolvePadAxis(control.pad?.x);
      const y = resolvePadAxis(control.pad?.y);
      return { x: snapPadAxis(sample(x.min, x.max, x.step), x), y: snapPadAxis(sample(y.min, y.max, y.step), y) };
    }
    case 'select': {
      if (!control.options?.length) return undefined;
      const option = pick(control.options);
      return typeof option === 'string' ? option : option.value;
    }
    default: return undefined;
  }
}

/** The rows the dice changes, those of nested folders included. A `_dice: false` folder has none. */
export function randomizable(rows: readonly RandomizeRow[]): RandomizeRow[] {
  return rows.flatMap(({ panelId, control }) => control.type === 'folder'
    ? randomizable((control.dice === false ? [] : control.children ?? []).map((child) => ({ panelId, control: child })))
    : canRandomize(control) ? [{ panelId, control }] : []);
}

/** Gives every row a random value, in one write for each panel. */
export function randomize(rows: readonly RandomizeRow[]): void {
  const updates = new Map<string, Record<string, DialValue>>();
  for (const { panelId, control } of randomizable(rows)) {
    const value = randomValue(control);
    if (value === undefined) continue;
    updates.set(panelId, { ...updates.get(panelId), [control.path]: value });
  }
  for (const [panelId, values] of updates) DialStore.updateValues(panelId, values, { source: 'user' });
}

/** The dice's click for a folder, or nothing when the folder shows no dice. */
export function rollOf(dice: Dice, title: string, rows: readonly RandomizeRow[]): (() => void) | undefined {
  if (!dice || randomizable(rows).length === 0) return undefined;
  const roll = () => randomize(rows);
  return dice === true ? roll : () => dice(title, roll);
}
