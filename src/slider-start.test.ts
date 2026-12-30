import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createElement } from 'react';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Slider } from './components/Slider';
import { createSliderStart, startNumber } from './slider-start';
import { DialStore } from './store/DialStore';

// Motion asks whether what it animates is an element, and Node has none.
globalThis.HTMLElement ??= class {} as typeof HTMLElement;

const USER = { source: 'user' } as const;

function withPanel(id: string, run: (id: string) => void) {
  DialStore.registerPanel(id, id, { size: [5, 0, 100, 1], count: [8, 0, 100, 1], move: { type: 'spring', visualDuration: 0.3, bounce: 0.2 } });
  try { run(id); } finally { DialStore.unregisterPanel(id); }
}

describe('the start of a slider', () => {
  it('stays through its own edits, and moves with a value from outside', () => {
    const start = createSliderStart(10);
    start.edit(20); start.show(20);
    start.edit(30); start.show(30);
    assert.equal(start.value(), 10);
    start.show(50);
    assert.equal(start.value(), 50);
    // An edit to the value it shows changes nothing, so the next value is from outside.
    start.edit(50); start.show(60);
    assert.equal(start.value(), 60);
  });

  it('is the default, after edits too', () => withPanel('start-default', (id) => {
    DialStore.updateValue(id, 'size', 70, USER);
    DialStore.updateValue(id, 'size', 80, USER);
    assert.equal(startNumber(id, 'size'), 5);
    DialStore.updateValue(id, 'move', { type: 'spring', visualDuration: 1, bounce: 0.5 }, USER);
    assert.equal(startNumber(id, 'move', 'bounce'), 0.2);
    assert.equal(startNumber(id, 'move', 'mass'), undefined);
    assert.equal(startNumber(id, 'move'), undefined);
  }));

  it('is the last value of the app for a control with no reset value', () => withPanel('start-host', (id) => {
    DialStore.setResetValues(id, { size: 40 });
    DialStore.updateValue(id, 'count', 12);
    DialStore.updateValue(id, 'count', 30, USER);
    DialStore.updateValue(id, 'count', 31, USER);
    assert.equal(startNumber(id, 'count'), 12);
    assert.equal(startNumber(id, 'size'), 40);
    DialStore.updateValue(id, 'count', 60);
    assert.equal(startNumber(id, 'count'), 60);
  }));

  it('stays when the app passes an edit back as the default, and follows a new default', () => {
    const id = 'start-defaults';
    DialStore.registerPanel(id, id, { size: [5, 0, 100, 1] });
    try {
      DialStore.updateValue(id, 'size', 70, USER);
      DialStore.updatePanel(id, id, { size: [70, 0, 100, 1] });
      assert.equal(startNumber(id, 'size'), 5);
      DialStore.updatePanel(id, id, { size: [9, 0, 100, 1] });
      assert.equal(startNumber(id, 'size'), 9);
    } finally { DialStore.unregisterPanel(id); }
  });

  it('stays when a default leaves out a field of the edited curve', () => {
    const id = 'start-curve';
    DialStore.registerPanel(id, id, { move: { type: 'spring', bounce: 0.2 } });
    try {
      DialStore.updateValue(id, 'move', { type: 'spring', bounce: 0.7, visualDuration: 3 }, USER);
      DialStore.updatePanel(id, id, { move: { type: 'spring', bounce: 0.7 } });
      assert.equal(startNumber(id, 'move', 'bounce'), 0.2);
    } finally { DialStore.unregisterPanel(id); }
  });

  it('is the value of the version a switch loads', () => withPanel('start-version', (id) => {
    DialStore.setResetValues(id, {});
    const one = DialStore.savePreset(id, 'One');
    DialStore.updateValue(id, 'count', 20, USER);
    const two = DialStore.savePreset(id, 'Two');
    DialStore.updateValue(id, 'count', 90, USER);
    assert.equal(startNumber(id, 'count'), 8);
    DialStore.loadPreset(id, one);
    DialStore.loadPreset(id, two);
    assert.equal(startNumber(id, 'count'), 90);
    DialStore.updateValue(id, 'count', 30, USER);
    assert.equal(startNumber(id, 'count'), 90);
  }));

  it('comes back on a double click, within the range', () => {
    const sent: number[] = [];
    let renderer: ReactTestRenderer | undefined;
    let resetTo: (() => number | undefined) | undefined;
    const draw = (value: number) => createElement(Slider, { label: 'Size', value, min: 0, max: 100, step: 1, resetTo, onChange: (next: number) => { sent.push(next); } });
    const doubleClick = () => act(() => renderer!.root.findByProps({ role: 'slider' }).props.onDoubleClick());
    try {
      act(() => { renderer = create(draw(10)); });
      act(() => renderer!.update(draw(25)));
      doubleClick();
      resetTo = () => 40;
      act(() => renderer!.update(draw(25)));
      doubleClick();
      resetTo = () => 400;
      act(() => renderer!.update(draw(25)));
      doubleClick();
      assert.deepEqual(sent, [25, 40, 100]);
    } finally { act(() => renderer?.unmount()); }
  });
});
