import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DialStore, type UserChange } from './store/DialStore';

function withStorage(run: (storage: Map<string, string>, writes: () => number) => void) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const storage = new Map<string, string>();
  let writes = 0;
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { localStorage: {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => { writes++; storage.set(key, value); },
  } } });
  try { run(storage, () => writes); }
  finally {
    if (original) Object.defineProperty(globalThis, 'window', original);
    else Reflect.deleteProperty(globalThis, 'window');
  }
}

function presetValues(panelId: string, presetId: string) {
  return DialStore.getPresets(panelId).find((preset) => preset.id === presetId)?.values;
}

describe('write source', () => {
  it('saves a user write into the active version and tells user listeners, with the version it was made on', () => {
    const id = 'write-source-user';
    DialStore.registerPanel(id, id, { amount: [1, 0, 10], label: 'a' });
    const heard: UserChange[] = [];
    const all: UserChange[] = [];
    let notified = 0;
    const stopPanel = DialStore.subscribeUserChanges(id, (change) => {
      heard.push(change);
      // Panel listeners have run: the value is already in the panel.
      assert.equal(DialStore.getValue(id, 'amount'), 4);
    });
    const stopAll = DialStore.subscribeUserChanges('*', (change) => all.push(change));
    const stopNotify = DialStore.subscribe(id, () => notified++);
    try {
      const version = DialStore.savePreset(id, 'One');
      notified = 0;
      DialStore.updateValue(id, 'amount', 4, { source: 'user' });
      assert.equal(presetValues(id, version)?.amount, 4);
      assert.equal(notified, 1);
      assert.deepEqual(heard, [{ panelId: id, changes: { amount: 4 }, activePresetId: version }]);
      assert.deepEqual(all, heard);
    } finally {
      stopPanel();
      stopAll();
      stopNotify();
      DialStore.unregisterPanel(id);
    }
  });

  it('applies a host write to the panel without saving it anywhere or telling user listeners', () => {
    const id = 'write-source-host';
    DialStore.registerPanel(id, id, { amount: [1, 0, 10] });
    let user = 0;
    let notified = 0;
    const stopUser = DialStore.subscribeUserChanges(id, () => user++);
    const stopAll = DialStore.subscribeUserChanges('*', () => user++);
    const stopNotify = DialStore.subscribe(id, () => notified++);
    try {
      // Base (no active version): a host write leaves the base values alone.
      DialStore.updateValue(id, 'amount', 3);
      assert.equal(DialStore.getValue(id, 'amount'), 3);
      assert.equal(notified, 1);
      const version = DialStore.savePreset(id, 'One');
      DialStore.updateValues(id, { amount: 6 }, { source: 'host' });
      assert.equal(DialStore.getValue(id, 'amount'), 6);
      assert.equal(presetValues(id, version)?.amount, 3);
      assert.equal(user, 0);
      // Back to base: the base still holds the value before the host write.
      DialStore.clearActivePreset(id);
      assert.equal(DialStore.getValue(id, 'amount'), 1);
    } finally {
      stopUser();
      stopAll();
      stopNotify();
      DialStore.unregisterPanel(id);
    }
  });

  it('skips a host write of the value the panel already shows, even when the version differs', () => {
    const id = 'write-source-host-same';
    DialStore.registerPanel(id, id, { amount: [1, 0, 10] });
    let notified = 0;
    const stopNotify = DialStore.subscribe(id, () => notified++);
    try {
      const version = DialStore.savePreset(id, 'One');
      DialStore.updateValue(id, 'amount', 5);
      notified = 0;
      DialStore.updateValue(id, 'amount', 5);
      assert.equal(notified, 0);
      // A user write of the same value still saves it into the version.
      DialStore.updateValue(id, 'amount', 5, { source: 'user' });
      assert.equal(presetValues(id, version)?.amount, 5);
    } finally {
      stopNotify();
      DialStore.unregisterPanel(id);
    }
  });

  it('tells user listeners about a user write to a locked version but keeps the version as saved', () => {
    const id = 'write-source-locked';
    DialStore.registerPanel(id, id, { amount: [1, 0, 10] });
    const heard: UserChange[] = [];
    const stop = DialStore.subscribeUserChanges(id, (change) => heard.push(change));
    try {
      const version = DialStore.savePreset(id, 'One');
      DialStore.setPresetLocked(id, version, true);
      DialStore.updateValue(id, 'amount', 8, { source: 'user' });
      assert.equal(DialStore.getValue(id, 'amount'), 8);
      assert.equal(presetValues(id, version)?.amount, 1);
      assert.equal(heard.length, 1);
      assert.equal(heard[0].activePresetId, version);
    } finally {
      stop();
      DialStore.unregisterPanel(id);
    }
  });

  it('persists user writes only', () => withStorage((storage, writes) => {
    const id = 'write-source-persist';
    DialStore.registerPanel(id, id, { amount: [1, 0, 10] }, undefined, { persist: { key: id } });
    try {
      const before = writes();
      DialStore.updateValue(id, 'amount', 2);
      assert.equal(writes(), before);
      assert.equal(JSON.parse(storage.get(id)!).values.amount, 1);
      DialStore.updateValue(id, 'amount', 3, { source: 'user' });
      assert.equal(writes(), before + 1);
      assert.equal(JSON.parse(storage.get(id)!).values.amount, 3);
    } finally { DialStore.unregisterPanel(id); }
  }));

  it('carries the source through resets', () => {
    const id = 'write-source-reset';
    DialStore.registerPanel(id, id, { look: { _reset: true, amount: [1, 0, 10], size: [2, 0, 10] } });
    const heard: UserChange[] = [];
    const stop = DialStore.subscribeUserChanges(id, (change) => heard.push(change));
    try {
      DialStore.updateValues(id, { 'look.amount': 4, 'look.size': 5 }, { source: 'user' });
      heard.length = 0;
      DialStore.resetPaths(id, ['look.amount']);
      assert.equal(DialStore.getValue(id, 'look.amount'), 1);
      assert.equal(heard.length, 0);
      // The host reset showed 1 but saved nothing: the user reset saves it.
      DialStore.resetFolder(id, 'look', { source: 'user' });
      assert.deepEqual(heard.map((change) => change.changes), [{ 'look.amount': 1, 'look.size': 2 }]);
      DialStore.updateValue(id, 'look.amount', 7, { source: 'user' });
      heard.length = 0;
      DialStore.resetValues(id, { source: 'user' });
      assert.deepEqual(heard.map((change) => change.changes), [{ 'look.amount': 1 }]);
      heard.length = 0;
      DialStore.updateValue(id, 'look.amount', 7);
      DialStore.resetValues(id);
      assert.equal(heard.length, 0);
    } finally {
      stop();
      DialStore.unregisterPanel(id);
    }
  });

  it('stops telling a listener once it unsubscribes', () => {
    const id = 'write-source-unsubscribe';
    DialStore.registerPanel(id, id, { amount: [1, 0, 10] });
    let heard = 0;
    const stop = DialStore.subscribeUserChanges('*', () => heard++);
    try {
      DialStore.updateValue(id, 'amount', 2, { source: 'user' });
      stop();
      DialStore.updateValue(id, 'amount', 3, { source: 'user' });
      assert.equal(heard, 1);
    } finally { DialStore.unregisterPanel(id); }
  });
});
