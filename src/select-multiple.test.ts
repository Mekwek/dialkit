import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { describe, it } from 'node:test';
import { Children, createElement, type ReactElement, type ReactNode } from 'react';
import { ControlRenderer } from './components/ControlRenderer';
import { SelectControl, clearSelectRow, selectRowText, selectRows, toggleSelectValue } from './components/SelectControl';
import { DialStore, resolveDialValues, type DialConfig, type ResolvedValues } from './store/DialStore';

const { createRenderer: createShallowRenderer } = createRequire(import.meta.url)('react-test-renderer/shallow') as typeof import('react-test-renderer/shallow');

const options = [
  { value: 'c1', label: 'Harbor', group: 'Client' },
  { value: 't1', label: 'photo', group: 'Type' },
  { value: 'c2', label: 'darkroom.engineering', group: 'Client' },
  'loose',
  { value: 'c3', label: 'Acme', group: 'Client' },
];

describe('multiple select store', () => {
  it('registers a multiple select with an array value, [] by default', () => {
    const id = 'multi-register';
    const config = {
      tags: { type: 'select', multiple: true, display: 'rows', options },
      picked: { type: 'select', multiple: true, options: ['a', 'b'], default: ['b'] },
    } satisfies DialConfig;
    const typed: ResolvedValues<typeof config> = resolveDialValues(config, {});
    const tags: string[] = typed.tags;
    assert.deepEqual(tags, []);
    assert.deepEqual(typed.picked, ['b']);
    try {
      DialStore.registerPanel(id, 'Config', config);
      assert.deepEqual(DialStore.getControl(id, 'tags'), { type: 'select', path: 'tags', label: 'Tags', options, display: 'rows', multiple: true });
      assert.deepEqual(DialStore.getValues(id), { tags: [], picked: ['b'] });
      DialStore.updateValue(id, 'tags', ['c1', 't1']);
      assert.deepEqual(resolveDialValues(config, DialStore.getValues(id)).tags, ['c1', 't1']);
    } finally { DialStore.unregisterPanel(id); }
  });

  it('keeps a stored array on registration, even ids no option lists yet', () => {
    const id = 'multi-keep';
    try {
      DialStore.registerPanel(id, 'Config', { tags: { type: 'select', multiple: true, options: [] } });
      DialStore.updateValue(id, 'tags', ['c1', 'later']);
      DialStore.registerPanel(id, 'Config', { tags: { type: 'select', multiple: true, options } });
      assert.deepEqual(DialStore.getValue(id, 'tags'), ['c1', 'later']);
    } finally { DialStore.unregisterPanel(id); }
  });

  it('replaces a value that is not a string array with the default', () => {
    const id = 'multi-fallback';
    try {
      DialStore.registerPanel(id, 'Config', { tags: { type: 'select', options: ['c1', 'c2'] } });
      assert.equal(DialStore.getValue(id, 'tags'), 'c1');
      DialStore.registerPanel(id, 'Config', { tags: { type: 'select', multiple: true, options } });
      assert.deepEqual(DialStore.getValue(id, 'tags'), []);
      DialStore.updateValue(id, 'tags', [1, 2] as unknown as string[]);
      DialStore.registerPanel(id, 'Config', { tags: { type: 'select', multiple: true, options, default: ['c3'] } });
      assert.deepEqual(DialStore.getValue(id, 'tags'), ['c3']);
    } finally { DialStore.unregisterPanel(id); }
  });

  it('leaves a single select as it was: a string, and an unknown value becomes the default', () => {
    const id = 'multi-single';
    try {
      DialStore.registerPanel(id, 'Config', { mode: { type: 'select', options: ['a', 'b'], default: 'b' } });
      assert.equal('multiple' in DialStore.getControl(id, 'mode')!, false);
      DialStore.updateValue(id, 'mode', 'a');
      DialStore.registerPanel(id, 'Config', { mode: { type: 'select', options: ['a', 'b'], default: 'b' } });
      assert.equal(DialStore.getValue(id, 'mode'), 'a');
      DialStore.registerPanel(id, 'Config', { mode: { type: 'select', options: ['b', 'c'], default: 'b' } });
      assert.equal(DialStore.getValue(id, 'mode'), 'b');
      DialStore.updateValue(id, 'mode', ['c']);
      DialStore.registerPanel(id, 'Config', { mode: { type: 'select', options: ['b', 'c'], default: 'b' } });
      assert.equal(DialStore.getValue(id, 'mode'), 'b');
    } finally { DialStore.unregisterPanel(id); }
  });
});

describe('multiple select rows', () => {
  it('groups options into rows in first-appearance order, ungrouped under the control label', () => {
    const rows = selectRows(options, 'Tags', true);
    assert.deepEqual(rows.map(row => [row.label, row.options.map(option => option.label)]), [
      ['Client', ['Harbor', 'darkroom.engineering', 'Acme']],
      ['Type', ['photo']],
      ['Tags', ['loose']],
    ]);
    assert.deepEqual(selectRows(options, 'Tags', false).map(row => [row.label, row.options.length]), [['Tags', 5]]);
    assert.deepEqual(selectRows([], 'Tags', true), [{ key: '', label: 'Tags', options: [] }]);
  });

  it('toggles, clears one row, and writes the closed text', () => {
    const [client, type] = selectRows(options, 'Tags', true);
    assert.deepEqual(toggleSelectValue(['c1'], 'c2'), ['c1', 'c2']);
    assert.deepEqual(toggleSelectValue(['c1', 'c2'], 'c1'), ['c2']);
    assert.deepEqual(clearSelectRow(['c1', 't1', 'gone', 'c3'], client), ['t1', 'gone']);
    assert.equal(selectRowText(['t1'], client), 'All');
    assert.equal(selectRowText(['c2'], client), 'darkroom.engineering');
    assert.equal(selectRowText(['c3', 'c1'], client), 'Harbor, Acme');
    assert.equal(selectRowText(['c1', 'c2', 'c3'], client), 'Harbor, darkroom.engineering +1');
    assert.equal(selectRowText(['t1'], type), 'photo');
  });
});

interface RowProps { label: string; valueText: string; open: boolean; onOpenChange: (open: boolean) => void; children: ReactNode }
interface CheckProps { label: string; selected: boolean; onClick: () => void }

describe('multiple select in React', () => {
  it('ticks two options with the row staying open, and All clears the row', () => {
    let value: string[] = ['t1'];
    const shallow = createShallowRenderer();
    const element = () => (drawn(createElement(SelectControl, {
      label: 'Tags', multiple: true, display: 'rows', options, value, onChange: (next: string[]) => { value = next; },
    })));
    shallow.render(element());
    const rows = () => Children.toArray((shallow.getRenderOutput() as ReactElement<{ children: ReactNode }>).props.children) as ReactElement<RowProps>[];
    const checks = (row: ReactElement<RowProps>) => Children.toArray(row.props.children) as ReactElement<CheckProps>[];
    try {
      assert.equal((shallow.getRenderOutput() as ReactElement<{ className: string }>).props.className, 'dialkit-select-rows');
      assert.deepEqual(rows().map(row => [row.props.label, row.props.valueText]), [['Client', 'All'], ['Type', 'photo'], ['Tags', 'All']]);

      rows()[0].props.onOpenChange(true);
      checks(rows()[0])[1].props.onClick();
      shallow.render(element());
      checks(rows()[0])[3].props.onClick();
      shallow.render(element());
      assert.deepEqual(value, ['t1', 'c1', 'c3']);
      assert.equal(rows()[0].props.open, true);
      assert.deepEqual(checks(rows()[0]).map(check => [check.props.label, check.props.selected]),
        [['All', false], ['Harbor', true], ['darkroom.engineering', false], ['Acme', true]]);
      assert.equal(rows()[0].props.valueText, 'Harbor, Acme');

      rows()[1].props.onOpenChange(true);
      assert.deepEqual(rows().map(row => row.props.open), [false, true, false]);
      rows()[0].props.onOpenChange(false);
      assert.deepEqual(rows().map(row => row.props.open), [false, true, false]);

      checks(rows()[1])[0].props.onClick();
      shallow.render(element());
      assert.deepEqual(value, ['c1', 'c3']);
      assert.equal(rows()[1].props.open, true);
      assert.equal(checks(rows()[1])[0].props.selected, true);
    } finally { shallow.unmount(); }
  });

  it('draws one row named by the label without display rows, labels as given', () => {
    const shallow = createShallowRenderer();
    shallow.render(drawn(createElement(SelectControl, { label: 'Tags', multiple: true, options: ['harbor'], value: [], onChange: () => {} })));
    const row = shallow.getRenderOutput() as ReactElement<RowProps>;
    try {
      assert.equal(row.props.label, 'Tags');
      assert.deepEqual((Children.toArray(row.props.children) as ReactElement<CheckProps>[]).map(check => check.props.label), ['All', 'harbor']);
    } finally { shallow.unmount(); }
  });

  it('hands the renderer value and multiple to the select', () => {
    const id = 'multi-renderer';
    try {
      DialStore.registerPanel(id, 'Config', { tags: { type: 'select', multiple: true, display: 'rows', options } });
      DialStore.updateValue(id, 'tags', ['c2']);
      const shallow = createShallowRenderer();
      shallow.render(createElement(ControlRenderer, { panelId: id, controls: DialStore.getPanel(id)!.controls, values: DialStore.getValues(id) }));
      const [row] = Children.toArray((shallow.getRenderOutput() as ReactElement<{ children: ReactNode }>).props.children) as ReactElement[];
      const select = drawn(row) as ReactElement<{ multiple: boolean; value: string[]; display: string; onChange: (value: string[]) => void }>;
      assert.equal(select.type, SelectControl);
      assert.deepEqual([select.props.multiple, select.props.value, select.props.display], [true, ['c2'], 'rows']);
      select.props.onChange(['c2', 'c1']);
      assert.deepEqual(DialStore.getValue(id, 'tags'), ['c2', 'c1']);
      shallow.unmount();
    } finally { DialStore.unregisterPanel(id); }
  });
});

/** What an element draws, one level further down. */
function drawn(element: ReactElement): ReactElement {
  const shallow = createShallowRenderer();
  shallow.render(element);
  const output = shallow.getRenderOutput() as ReactElement;
  shallow.unmount();
  return output;
}
