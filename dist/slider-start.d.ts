/**
 * Remembers the value a slider started on, which a double click puts back when
 * the slider has no default. A value that comes from outside the slider, such
 * as a version switch, is a new start.
 */
declare function createSliderStart(initial: number): {
    /** Tells the value the slider shows now. */
    show(value: number): void;
    /** Tells that the slider itself is about to send `value`. */
    edit(value: number): void;
    value: () => number;
};
/**
 * What a double click puts back in the slider of a control, or in one number
 * (`key`) of a spring or a transition. See `DialStore.getStartValue`.
 */
declare function startNumber(panelId: string, path: string, key?: string): number | undefined;

export { createSliderStart, startNumber };
