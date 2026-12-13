import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { createElement } from 'react';
import { act, create, type ReactTestInstance, type ReactTestRenderer } from 'react-test-renderer';
import { DialRoot, type DialToolbarSlot } from './components/DialRoot';
import { DialStore } from './store/DialStore';

const hasClass = (node: ReactTestInstance, className: string) =>
  typeof node.type === 'string' && typeof node.props.className === 'string' && node.props.className.split(' ').includes(className);
const slotsIn = (root: ReactTestInstance) =>
  root.findAll(node => node.type === 'span' && typeof node.props['data-slot'] === 'string');
/** The DOM children of a drawn element, looking through components and fragments. */
const hostChildren = (node: ReactTestInstance): ReactTestInstance[] =>
  node.children.flatMap(child => typeof child === 'string' ? [] : typeof child.type === 'string' ? [child] : hostChildren(child));
/** The toolbar row a host button was drawn in: its class, and whether the button is the row's last child. */
const rowOf = (slot: ReactTestInstance) => {
  let node: ReactTestInstance | null = slot.parent;
  while (node && !hasClass(node, 'dialkit-panel-toolbar') && !hasClass(node, 'dialkit-panel-section-toolbar')) node = node.parent;
  if (!node) throw new Error(`${slot.props['data-slot']} is in no toolbar`);
  const kids = hostChildren(node);
  return { row: hasClass(node, 'dialkit-panel-toolbar') ? 'header' : 'section', last: kids[kids.length - 1] === slot };
};

describe('DialRoot toolbarActions', () => {
  const ids = ['ta-header', 'ta-group-a', 'ta-group-b', 'ta-loose-a', 'ta-loose-b', 'ta-alone', 'ta-bare'];
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  const originalResizeObserver = globalThis.ResizeObserver;
  const originalMutationObserver = globalThis.MutationObserver;

  before(() => {
    // Just enough of a browser for the root: the window's height, key and
    // focus listeners, the hint layer's elements and observers, and the body the version
    // menu keeps its list on (a container of the test renderer's own shape).
    const listeners = { addEventListener() {}, removeEventListener() {} };
    const element = () => ({ style: {}, dataset: {}, setAttribute() {}, removeAttribute() {}, append() {}, remove() {}, ...listeners });
    globalThis.window = { innerWidth: 1200, innerHeight: 800, ...listeners } as unknown as Window & typeof globalThis;
    globalThis.document = { ...listeners, createElement: element, body: { nodeType: 1, children: [] } } as unknown as Document;
    const Observer = class { observe() {} unobserve() {} disconnect() {} };
    globalThis.ResizeObserver = Observer as unknown as typeof ResizeObserver;
    globalThis.MutationObserver = Observer as unknown as typeof MutationObserver;
    DialStore.registerPanel('ta-header', 'Versions', { zoom: [1, 0, 4, 0.1] }, undefined, { group: 'Scene', groupHeader: true });
    DialStore.registerPanel('ta-group-a', 'Layout', { gap: [8, 0, 32, 1] }, undefined, { group: 'Scene' });
    DialStore.registerPanel('ta-group-b', 'Look', { blur: [0, 0, 10, 1] }, undefined, { group: 'Scene' });
    DialStore.registerPanel('ta-loose-a', 'Loose A', { a: [1, 0, 2, 1] });
    DialStore.registerPanel('ta-loose-b', 'Loose B', { b: [1, 0, 2, 1] });
    // A group of one panel draws it on its own, in its own header.
    DialStore.registerPanel('ta-alone', 'Alone', { c: [1, 0, 2, 1] }, undefined, { group: 'Solo' });
    DialStore.registerPanel('ta-bare', 'Bare', { d: [1, 0, 2, 1] }, undefined, { group: 'Bare', toolbar: false });
  });

  after(() => {
    for (const id of ids) DialStore.unregisterPanel(id);
    globalThis.window = originalWindow;
    globalThis.document = originalDocument;
    globalThis.ResizeObserver = originalResizeObserver;
    globalThis.MutationObserver = originalMutationObserver;
  });

  it('draws the host buttons at the end of each panel toolbar and names where it sits', () => {
    const calls: DialToolbarSlot[] = [];
    const toolbarActions = (slot: DialToolbarSlot) => {
      calls.push(slot);
      return createElement('span', { 'data-slot': `${slot.place}:${slot.panelId}` });
    };
    let renderer: ReactTestRenderer | undefined;
    try {
      act(() => { renderer = create(createElement(DialRoot, { mode: 'inline', productionEnabled: true, versions: 'menu', toolbarActions })); });
      const drawn = slotsIn(renderer!.root).map(slot => ({ slot: slot.props['data-slot'] as string, ...rowOf(slot) }));
      assert.deepEqual(
        drawn.sort((a, b) => a.slot.localeCompare(b.slot)),
        [
          { slot: 'group-header:ta-header', row: 'header', last: true },
          { slot: 'group-section:ta-group-a', row: 'section', last: true },
          { slot: 'group-section:ta-group-b', row: 'section', last: true },
          { slot: 'panel:ta-alone', row: 'header', last: true },
          { slot: 'shell-section:ta-loose-a', row: 'section', last: true },
          { slot: 'shell-section:ta-loose-b', row: 'section', last: true },
        ],
      );
      // The panel without a toolbar is asked, but has nowhere to draw.
      assert.ok(calls.some(call => call.panelId === 'ta-bare' && call.place === 'panel'));
    } finally {
      act(() => renderer?.unmount());
    }
  });

  it('draws a toolbar only where the host returns something, and nothing without the prop', () => {
    let renderer: ReactTestRenderer | undefined;
    try {
      const toolbarActions = ({ panelId, place }: DialToolbarSlot) =>
        place === 'shell-section' ? null : createElement('span', { 'data-slot': panelId });
      act(() => { renderer = create(createElement(DialRoot, { mode: 'inline', productionEnabled: true, versions: 'menu', toolbarActions })); });
      assert.deepEqual(slotsIn(renderer!.root).map(slot => slot.props['data-slot']).sort(), ['ta-alone', 'ta-group-a', 'ta-group-b', 'ta-header']);
      act(() => renderer!.update(createElement(DialRoot, { mode: 'inline', productionEnabled: true, versions: 'menu' })));
      assert.equal(slotsIn(renderer!.root).length, 0);
    } finally {
      act(() => renderer?.unmount());
    }
  });
});
