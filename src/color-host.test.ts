import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';
import {
  getColorHost, getSavedColors, setColorHost, setSavedColors, subscribeColorHost,
} from './store/ColorHost';

describe('color host', () => {
  afterEach(() => { setColorHost({}); setSavedColors([]); });

  it('shares one host and saved list across module copies and notifies', () => {
    let calls = 0;
    const stop = subscribeColorHost(() => calls++);
    const deleteColor = async () => {};
    setColorHost({ deleteColor });
    setSavedColors([{ id: 'a', color: 'oklch(0.7 0.2 145)' }]);
    assert.equal(calls, 2);
    const shared = (globalThis as unknown as Record<symbol, { host: unknown; saved: unknown }>)[Symbol.for('dialkit.colorHost')];
    assert.equal(shared.host, getColorHost());
    assert.equal(shared.saved, getSavedColors());
    assert.equal(getColorHost().deleteColor, deleteColor);
    stop();
    setColorHost({});
    assert.equal(calls, 2);
    assert.equal(getColorHost().deleteColor, undefined);
  });

  it('leaves out values that are no color', () => {
    setSavedColors([{ id: 'a', color: 'nope' }, { id: 'b', color: '#00ff0080' }]);
    assert.deepEqual(getSavedColors(), [{ id: 'b', color: '#00ff0080' }]);
  });
});
