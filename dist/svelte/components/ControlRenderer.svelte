<script lang="ts">
  import { getContext } from 'svelte';
  import { DialStore } from 'dialkit/store';
  import type { ControlMeta, DialValue, SpringConfig, TransitionConfig, DialPadValue, BackgroundValue, AnchorValue, PicturesValue } from 'dialkit/store';
  import { pictureAction } from '../../pictures';
  import { createHints } from '../hints.svelte.js';
  import { startNumber } from '../../slider-start';
  import Slider from './Slider.svelte';
  import Toggle from './Toggle.svelte';
  import Folder from './Folder.svelte';
  import SpringControl from './SpringControl.svelte';
  import TransitionControl from './TransitionControl.svelte';
  import TextControl from './TextControl.svelte';
  import SelectControl from './SelectControl.svelte';
  import ColorControl from './ColorControl.svelte';
  import ImageControl from './ImageControl.svelte';
  import DialPad from './DialPad.svelte';
  import AnchorControl from './AnchorControl.svelte';
  import PictureListControl from './PictureListControl.svelte';
  import Fields from './Fields.svelte';
  import BackgroundControl from './BackgroundControl.svelte';
  import ControlRenderer from './ControlRenderer.svelte';
  import { SHORTCUT_CTX } from './ShortcutListener.svelte';
  import type { ShortcutContextValue } from './ShortcutListener.svelte';
  import type { TransitionDurationControl } from './TransitionControl.svelte';
  import { controlTransition } from './transitions';
  import { heldBy } from '../../control-presence';

  let { panelId, control, values, transitionDuration, resetCount = 0, openFolder, onOpenFolderChange, animateControls = false } = $props<{
    panelId: string;
    control: ControlMeta;
    values: Record<string, DialValue>;
    transitionDuration?: TransitionDurationControl;
    /** Counts folder resets, so sliders can spring to the values a reset sets. */
    resetCount?: number;
    /** Path of the one open top-level folder in accordion mode, or null when all are closed. */
    openFolder?: string | null;
    onOpenFolderChange?: (path: string | null) => void;
    /** Slide controls in and out as their visibility rules change. */
    animateControls?: boolean;
  }>();

  const shortcutCtx = getContext<ShortcutContextValue | undefined>(SHORTCUT_CTX);

  // Hinted action buttons are the renderer's own rows; each control mounts its own.
  createHints(() => control.type === 'action' && !!control.hint);

  const controlValue = $derived(values[control.path]);
  // The reset button of the folder this control draws: a `_reset` folder, a
  // spring, a transition, or a background. A folder reset adds to the count its children get.
  let folderResets = $state(0);
  const changed = $derived.by(() => {
    values;
    return !!control.reset && DialStore.isFolderChanged(panelId, control.path);
  });
  const onReset = $derived(control.reset ? () => {
    folderResets++;
    DialStore.resetFolder(panelId, control.path, { source: 'user' });
  } : undefined);

  // Accordion mode controls top-level folders; nested ones are rendered without openFolder.
  const accordion = $derived(openFolder !== undefined);
  const isShortcutActive = $derived(
    shortcutCtx ? shortcutCtx.activePanelId === panelId && shortcutCtx.activePath === control.path : false
  );
</script>

{#if control.type === 'slider'}
  <Slider
    label={control.label}
    hint={control.hint}
    value={controlValue as number}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
    min={control.min}
    max={control.max}
    step={control.step}
    unit={control.unit}
    shortcut={control.shortcut}
    shortcutActive={isShortcutActive}
    {resetCount}
    resetTo={() => startNumber(panelId, control.path)}
  />
{:else if control.type === 'toggle'}
  <Toggle
    label={control.label}
    hint={control.hint}
    checked={controlValue as boolean}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
    shortcut={control.shortcut}
    shortcutActive={isShortcutActive}
  />
{:else if control.type === 'spring'}
  <SpringControl
    {panelId}
    path={control.path}
    label={control.label}
    hint={control.hint}
    spring={controlValue as SpringConfig}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
    {onReset}
    {changed}
  />
{:else if control.type === 'transition'}
  <TransitionControl
    {panelId}
    path={control.path}
    label={control.label}
    hint={control.hint}
    value={controlValue as TransitionConfig}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
    durationControl={transitionDuration}
    {onReset}
    {changed}
  />
{:else if control.type === 'folder' && control.fields}
  <Fields
    label={control.label}
    controls={control.children ?? []}
    {values}
    defaults={DialStore.getDefaultValues(panelId)}
    hint={control.hint}
    onChange={(v) => DialStore.updateValues(panelId, v, { source: 'user' })}
  />
{:else if control.type === 'folder'}
  <Folder
    title={control.label}
    defaultOpen={DialStore.isFolderOpen(panelId, control.path, control.defaultOpen ?? true)}
    hint={control.hint}
    {onReset}
    {changed}
    open={accordion ? openFolder === control.path : undefined}
    onOpenChange={accordion ? (open) => onOpenFolderChange?.(open ? control.path : null) : (open) => DialStore.rememberFolder(panelId, control.path, open)}
  >
    {#if animateControls}
      {#each control.children ?? [] as child (child.path)}
        <div class="dialkit-control-wrapper" data-holds={heldBy(child)} transition:controlTransition>
          <ControlRenderer {panelId} control={child} {values} {transitionDuration} resetCount={resetCount + folderResets} animateControls />
        </div>
      {/each}
    {:else}
      {#each control.children ?? [] as child (child.path)}
        <ControlRenderer {panelId} control={child} {values} {transitionDuration} resetCount={resetCount + folderResets} />
      {/each}
    {/if}
  </Folder>
{:else if control.type === 'text'}
  <TextControl
    label={control.label}
    hint={control.hint}
    value={controlValue as string}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
    placeholder={control.placeholder}
  />
{:else if control.type === 'select'}
  <!-- Only React draws a multiple select; here it shows as a single select of its first value and a pick stores a one-item list. -->
  <SelectControl
    label={control.label}
    hint={control.hint}
    value={control.multiple ? (Array.isArray(controlValue) ? controlValue[0] ?? '' : '') : controlValue as string}
    options={control.options ?? []}
    onChange={(v) => DialStore.updateValue(panelId, control.path, control.multiple ? [v] : v, { source: 'user' })}
    display={control.display}
    hideLabel={control.hideLabel}
  />
{:else if control.type === 'color'}
  <ColorControl
    label={control.label}
    hint={control.hint}
    value={controlValue as string}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
  />
{:else if control.type === 'image'}
  <ImageControl
    options={control.options}
    label={control.label}
    hint={control.hint}
    value={controlValue as string}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
  />
{:else if control.type === 'pad'}
  <DialPad
    label={control.label}
    hint={control.hint}
    value={controlValue as DialPadValue}
    x={control.pad?.x}
    y={control.pad?.y}
    labels={control.pad?.labels}
    hideLabel={control.pad?.hideLabel}
    dragLabels={control.pad?.dragLabels}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
  />
{:else if control.type === 'anchor'}
  <AnchorControl
    label={control.label}
    hint={control.hint}
    value={controlValue as AnchorValue}
    onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
  />
{:else if control.type === 'pictures'}
  <PictureListControl
    label={control.label}
    hint={control.hint}
    families={control.pictures?.families ?? []}
    value={controlValue as PicturesValue}
    onPick={(id) => DialStore.triggerAction(panelId, pictureAction(control.path, id))}
  />
{:else if control.type === 'background'}
  <Folder title={control.label} defaultOpen={DialStore.isFolderOpen(panelId, control.path, true)} onOpenChange={(open) => DialStore.rememberFolder(panelId, control.path, open)} hint={control.hint} {onReset} {changed}>
    <BackgroundControl
      {panelId}
      label={control.label}
      value={controlValue as BackgroundValue}
      upload={control.background?.upload}
      onChange={(v) => DialStore.updateValue(panelId, control.path, v, { source: 'user' })}
    />
  </Folder>
{:else if control.type === 'action'}
  <button class="dialkit-button" data-hint={control.hint} onclick={() => DialStore.triggerAction(panelId, control.path)}>
    {control.label}
  </button>
{/if}
