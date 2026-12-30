import { ANCHOR_COLUMNS, ANCHOR_ROWS, anchorLabel, anchorValueFromKey, normalizeAnchorValue, type AnchorValue } from './anchor';
import { setHint } from './hints';

export type AnchorControlProps = {
  label: string;
  /** `null`: no cell is picked, and a click on any cell picks it. */
  value: AnchorValue | null;
  onChange: (value: AnchorValue) => void;
  /** A short sentence shown while H is held over the control. */
  hint?: string;
};

function element<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}

const sameCell = (a: AnchorValue, b: AnchorValue | null) => a.x === b?.x && a.y === b.y;

/** The option at a place across the grid, 0 to 1; outside it, the closest one. */
const nearest = <T>(options: readonly T[], ratio: number): T =>
  options[Math.min(options.length - 1, Math.max(0, Math.floor(ratio * options.length)))];

/** The cell the first arrow key picks, and the Tab stop, while no cell is picked. */
const MIDDLE: AnchorValue = { x: 'center', y: 'center' };

/**
 * The value a key gives: the next cell from the picked one, or, with none
 * picked, the middle cell for an arrow and the first or last for Home or End.
 */
export function anchorKeyPick(value: AnchorValue | null, key: string): AnchorValue | undefined {
  if (value) return anchorValueFromKey(value, key);
  const next = anchorValueFromKey(MIDDLE, key);
  return next && key.startsWith('Arrow') ? { ...MIDDLE } : next;
}

/**
 * One row: the name, then a 3 × 3 radio grid of dots. One pick sets both
 * axes. A press picks the nearest dot, a drag moves the pick from dot to dot,
 * and Escape during a drag gives the first pick back. With no cell picked,
 * every dot is small.
 */
export function mountAnchorControl(host: HTMLElement, initial: AnchorControlProps) {
  let props = initial;
  let value = normalizeAnchorValue(props.value);
  let drag: { pointerId: number; from: AnchorValue | null } | undefined;

  const row = element('div', 'dialkit-anchor');
  const name = element('span', 'dialkit-anchor-label');
  const grid = element('div', 'dialkit-anchor-grid');
  grid.setAttribute('role', 'radiogroup');
  row.append(name, grid);
  const cells = ANCHOR_ROWS.flatMap(y => ANCHOR_COLUMNS.map(x => {
    const cell = element('button', 'dialkit-anchor-cell');
    const option = { x, y };
    cell.type = 'button';
    cell.setAttribute('role', 'radio');
    cell.setAttribute('aria-label', anchorLabel(option));
    cell.append(element('span', 'dialkit-anchor-dot'));
    // A pointer's press is the grid's; this is a click from the keyboard or a screen reader.
    cell.addEventListener('click', event => { if (event.detail === 0) commit(option); });
    grid.append(cell);
    return { cell, option };
  }));
  host.append(row);

  function render() {
    setHint(row, props.hint);
    name.textContent = props.label;
    grid.setAttribute('aria-label', props.label);
    const stop = value ?? MIDDLE;
    for (const { cell, option } of cells) {
      cell.setAttribute('aria-checked', String(sameCell(option, value)));
      cell.tabIndex = sameCell(option, stop) ? 0 : -1;
    }
  }

  function commit(next: AnchorValue) {
    if (sameCell(next, value)) return;
    value = next;
    render();
    props.onChange({ ...value });
  }

  const focusPick = () => cells.find(({ option }) => sameCell(option, value))?.cell.focus({ preventScroll: true });

  function pickAt(event: PointerEvent) {
    const rect = grid.getBoundingClientRect();
    commit({
      x: nearest(ANCHOR_COLUMNS, (event.clientX - rect.left) / rect.width),
      y: nearest(ANCHOR_ROWS, (event.clientY - rect.top) / rect.height),
    });
  }

  function cancelDrag(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !drag) return;
    event.preventDefault();
    event.stopPropagation();
    const { from } = drag;
    endDrag();
    if (from) commit(from);
  }

  function endDrag() {
    if (!drag) return;
    const { pointerId } = drag;
    drag = undefined;
    window.removeEventListener('keydown', cancelDrag, true);
    if (grid.hasPointerCapture(pointerId)) grid.releasePointerCapture(pointerId);
  }

  grid.addEventListener('pointerdown', event => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    drag = { pointerId: event.pointerId, from: value };
    grid.setPointerCapture(event.pointerId);
    window.addEventListener('keydown', cancelDrag, true);
    pickAt(event);
    focusPick();
  });
  grid.addEventListener('pointermove', event => { if (event.pointerId === drag?.pointerId) pickAt(event); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    grid.addEventListener(type, event => {
      if (event.pointerId !== drag?.pointerId) return;
      endDrag();
      focusPick();
    });
  }

  grid.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const next = anchorKeyPick(value, event.key);
    if (!next) return;
    event.preventDefault();
    event.stopPropagation();
    commit(next);
    focusPick();
  });

  render();
  return {
    update(next: AnchorControlProps) {
      props = next;
      value = normalizeAnchorValue(next.value);
      render();
    },
    destroy() {
      endDrag();
      setHint(row, undefined);
      row.remove();
    },
  };
}
