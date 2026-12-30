import { C as ControlMeta, D as DialValue } from './DialStore-Bf1-XuXm.js';
import './dial-pad.js';
import './anchor.js';
import './pictures.js';
import './background.js';

type FieldsProps = {
    label: string;
    /** A `_fields` folder's children: two to four sliders and an optional toggle, the lock. */
    controls: ControlMeta[];
    values: Record<string, DialValue>;
    /** The panel's default values, which the row's reset puts back. */
    defaults: Record<string, DialValue>;
    /** Receives every path that changed, so a locked edit is saved as one update. */
    onChange: (values: Record<string, DialValue>) => void;
    /** A short sentence shown while H is held over the row. */
    hint?: string;
    /**
     * Most decimals a field shows at rest. The value keeps its precision:
     * only the display rounds, and typing starts from the exact value.
     */
    decimals?: number;
    /** Shows each value without trailing zeros: "1" for 1.00, "1.5" for 1.50. */
    trim?: boolean;
    /** Shows each number's unit after it, such as "45°". */
    units?: boolean;
    /** How far one pixel of a label drag, or one arrow key press, moves a value. Defaults to its step. */
    nudge?: number;
    /** Gives each number a lock of its own. Without it, no locks. */
    locks?: FieldLocks;
};
interface FieldLocks {
    /** The paths that are locked now. */
    paths: readonly string[];
    onToggle: (path: string, locked: boolean) => void;
}
type FieldRange = {
    min: number;
    max: number;
    step: number;
};
/**
 * Locked fields scale together: moving field `index` from `base[index]` to
 * `next` multiplies every field by the same ratio, so their proportions hold.
 * A field at 0 has no ratio, so the others move by the same amount instead.
 * Either way the change stops where the first field reaches its min or max.
 */
declare function scaleFields(ranges: FieldRange[], values: number[], index: number, next: number): number[];
/**
 * The lock's memory of where an edit started. Repeated edits of one field
 * scale from the same start values, so a long scrub or many steps keep the
 * exact proportions instead of compounding each step's rounding. Editing
 * another field, or any change made elsewhere, starts again from the
 * current values.
 */
declare function createFieldLock(): {
    /** Every field's value after moving field `index` to `next`. */
    change(ranges: FieldRange[], current: number[], index: number, next: number): number[];
    /**
     * Ends a scrub or a committed edit. A field that started at 0 moved the
     * others by an amount, not a ratio, so its next edit starts again from
     * the values it reached.
     */
    settle(): void;
    reset(): void;
};
/**
 * A field's value at rest: the decimals its step has, or at most
 * `decimals` of them, and never -0 once rounded. With `trim`, without
 * trailing zeros.
 */
declare function fieldText(value: number, { min, max, step }: FieldRange, decimals?: number, trim?: boolean): string;
/** The updates that put every value in the row back to its default; empty when none changed. */
declare function resetFields(controls: ControlMeta[], values: Record<string, DialValue>, defaults: Record<string, DialValue>): Record<string, DialValue>;
/**
 * One row of number fields shared by all five adapters. Drag a field's label to
 * scrub its value. Each value is a button; clicking it, or Enter or Space,
 * opens an input to type in, where Up/Down step it.
 *
 * A caption above the fields shows the label, the reset and the lock. Without
 * `captioned`, the label only names the group for screen readers.
 */
declare function mountFields(host: HTMLElement, initial: FieldsProps, captioned?: boolean): {
    /** Shakes the locks of the numbers at `paths`, after an edit they stopped. */
    shake(paths: readonly string[]): void;
    update(next: FieldsProps): void;
    destroy(): void;
};

export { type FieldLocks, type FieldsProps, createFieldLock, fieldText, mountFields, resetFields, scaleFields };
