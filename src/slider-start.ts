import { DialStore } from './store/DialStore';

/**
 * Remembers the value a slider started on, which a double click puts back when
 * the slider has no default. A value that comes from outside the slider, such
 * as a version switch, is a new start.
 */
export function createSliderStart(initial: number) {
  let start = initial;
  let shown = initial;
  let edited = false;
  return {
    /** Tells the value the slider shows now. */
    show(value: number): void {
      if (value === shown) return;
      shown = value;
      if (!edited) start = value;
      edited = false;
    },
    /** Tells that the slider itself is about to send `value`. */
    edit(value: number): void {
      edited = value !== shown;
    },
    value: () => start,
  };
}

/**
 * What a double click puts back in the slider of a control, or in one number
 * (`key`) of a spring or a transition. See `DialStore.getStartValue`.
 */
export function startNumber(panelId: string, path: string, key?: string): number | undefined {
  const start = DialStore.getStartValue(panelId, path);
  const value = key === undefined ? start : (start as Record<string, unknown> | undefined)?.[key];
  return typeof value === 'number' ? value : undefined;
}
