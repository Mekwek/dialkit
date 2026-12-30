import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ANCHOR_COLUMNS, ANCHOR_ROWS } from './anchor';
import { randomizable, randomize, randomValue, rollOf, type RandomizeRow } from './randomize';
import { DialStore, type DialConfig } from './store/DialStore';

const USER = { source: 'user' } as const;
const CONFIG = {
  size: [5, 0, 10, 0.5],
  grid: true,
  order: { type: 'select', options: [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }], default: 'a' },
  tint: { type: 'color', default: '#ff0000' },
  origin: { type: 'anchor', default: { x: 'center', y: 'center' } },
  name: { type: 'text', default: 'Hello' },
  move: { type: 'spring', visualDuration: 0.3, bounce: 0.2 },
  run: { type: 'action' },
  inner: { gap: [2, 0, 4, 1] },
  still: { _dice: false, x: [2, 0, 4, 1] },
} satisfies DialConfig;

function withPanel(id: string, run: (id: string, rows: RandomizeRow[]) => void) {
  DialStore.registerPanel(id, id, CONFIG);
  try { run(id, DialStore.getPanel(id)!.controls.map((control) => ({ panelId: id, control }))); }
  finally { DialStore.unregisterPanel(id); }
}

describe('lock', () => {
  it('keeps a value through edits, resets and the dice, and lets the app change it', () => withPanel('lock-values', (id, rows) => {
    DialStore.updateValue(id, 'size', 7, USER);
    DialStore.setLocked(id, ['size'], true);
    DialStore.updateValues(id, { size: 1, grid: false }, USER);
    assert.equal(DialStore.getValue(id, 'size'), 7);
    assert.equal(DialStore.getValue(id, 'grid'), false);
    // Nothing a reset can change is left, so its button hides.
    assert.equal(DialStore.hasChanges(id, ['size']), false);
    DialStore.resetPaths(id, ['size', 'grid'], USER);
    for (let roll = 0; roll < 20; roll++) randomize(rows);
    assert.equal(DialStore.getValue(id, 'size'), 7);
    DialStore.updateValue(id, 'size', 3);
    assert.equal(DialStore.getValue(id, 'size'), 3);
    DialStore.setLocked(id, ['size'], false);
    DialStore.updateValue(id, 'size', 9, USER);
    assert.equal(DialStore.getValue(id, 'size'), 9);
  }));

  it('keeps the tab of a locked spring with its value', () => withPanel('lock-mode', (id) => {
    DialStore.setLocked(id, ['move'], true);
    assert.equal(DialStore.isLocked(id, 'move.__mode'), true);
    assert.equal(DialStore.isLocked(id, 'size'), false);
  }));
});

describe('dice', () => {
  it('leaves out text, springs, actions and a folder without dice, and goes into the others', () => withPanel('dice-rows', (_id, rows) => {
    assert.deepEqual(randomizable(rows).map(({ control }) => control.path), ['size', 'grid', 'order', 'tint', 'origin', 'inner.gap']);
  }));

  it('gives values inside the range and on the step, or one of the options', () => withPanel('dice-values', (id) => {
    const value = (path: string) => randomValue(DialStore.getControl(id, path)!);
    for (let roll = 0; roll < 50; roll++) {
      const size = value('size') as number;
      assert.ok(size >= 0 && size <= 10 && Number.isInteger(size * 2), String(size));
      assert.ok(['a', 'b'].includes(value('order') as string));
      const origin = value('origin') as { x: never; y: never };
      assert.ok(ANCHOR_COLUMNS.includes(origin.x) && ANCHOR_ROWS.includes(origin.y));
    }
    assert.equal(value('name'), undefined);
  }));

  it('changes a folder in one write a person made, which the app can wrap', () => withPanel('dice-write', (id, rows) => {
    let writes = 0;
    const stop = DialStore.subscribeUserChanges(id, () => { writes++; });
    const steps: string[] = [];
    rollOf((title, roll) => { steps.push(title); roll(); }, 'Canvas', rows)!();
    stop();
    assert.equal(writes, 1);
    assert.deepEqual(steps, ['Canvas']);
    assert.equal(rollOf(false, 'Canvas', rows), undefined);
    assert.equal(rollOf(true, 'Canvas', rows.filter(({ control }) => control.type === 'text')), undefined);
  }));
});
