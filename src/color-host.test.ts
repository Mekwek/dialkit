import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import {
  getColorHost, getColorSwatches, getSavedColors, setColorHost, setColorSwatches, setSavedColors, subscribeColorHost,
} from './store/ColorHost';

describe('color host', () => {
  afterEach(() => { setColorHost({}); setColorSwatches([]); setSavedColors([]); });

  it('shares one host, swatches and saved list across module copies and notifies', () => {
    let calls = 0;
    const stop = subscribeColorHost(() => calls++);
    const deleteColor = async () => {};
    setColorHost({ deleteColor });
    setColorSwatches(['#ff5500']);
    setSavedColors([{ id: 'a', color: 'oklch(0.7 0.2 145)' }]);
    assert.equal(calls, 3);
    const shared = (globalThis as unknown as Record<symbol, { host: unknown; swatches: unknown; saved: unknown }>)[Symbol.for('dialkit.colorHost')];
    assert.equal(shared.host, getColorHost());
    assert.equal(shared.swatches, getColorSwatches());
    assert.equal(shared.saved, getSavedColors());
    assert.equal(getColorHost().deleteColor, deleteColor);
    stop();
    setColorHost({});
    assert.equal(calls, 3);
    assert.equal(getColorHost().deleteColor, undefined);
  });

  it('leaves out values that are no color', () => {
    setColorSwatches(['#ff5500', 'nope', '']);
    setSavedColors([{ id: 'a', color: 'nope' }, { id: 'b', color: '#00ff0080' }]);
    assert.deepEqual(getColorSwatches(), ['#ff5500']);
    assert.deepEqual(getSavedColors(), [{ id: 'b', color: '#00ff0080' }]);
  });
});
