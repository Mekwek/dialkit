<script lang="ts">
  import { DialStore } from 'dialkit/store';
  import type { SpringConfig } from 'dialkit/store';
  import { HINTS } from '../../hints';
  import { startNumber } from '../../slider-start';
  import Folder from './Folder.svelte';
  import Slider from './Slider.svelte';
  import SegmentedControl from './SegmentedControl.svelte';
  import SpringVisualization from './SpringVisualization.svelte';

  let { panelId, path, label, spring, onChange, onReset, changed = false, hint } = $props<{
    panelId: string;
    path: string;
    label: string;
    spring: SpringConfig;
    onChange: (spring: SpringConfig) => void;
    /** Shows a reset button in the header. See Folder's onReset. */
    onReset?: () => void;
    changed?: boolean;
    hint?: string;
  }>();

  let mode = $state<'simple' | 'advanced'>(DialStore.getSpringMode(panelId, path));

  $effect(() => {
    const unsub = DialStore.subscribe(panelId, () => {
      mode = DialStore.getSpringMode(panelId, path);
    });
    return unsub;
  });

  const isSimpleMode = $derived(mode === 'simple');

  const cache: {
    simple: SpringConfig;
    advanced: SpringConfig;
  } = {
    simple: spring.visualDuration !== undefined ? spring : { type: 'spring', visualDuration: 0.3, bounce: 0.2 },
    advanced: spring.stiffness !== undefined ? spring : { type: 'spring', stiffness: 200, damping: 25, mass: 1 },
  };

  const handleModeChange = (newMode: string) => {
    const typedMode = newMode as 'simple' | 'advanced';

    if (isSimpleMode) {
      cache.simple = spring;
    } else {
      cache.advanced = spring;
    }

    DialStore.updateSpringMode(panelId, path, typedMode);

    if (typedMode === 'simple') {
      onChange(cache.simple);
    } else {
      onChange(cache.advanced);
    }
  };

  const startOf = (key: keyof SpringConfig) => startNumber(panelId, path, key);

  const handleUpdate = (key: keyof SpringConfig, value: number) => {
    if (isSimpleMode) {
      const { stiffness, damping, mass, ...rest } = spring;
      onChange({ ...rest, [key]: value });
    } else {
      const { visualDuration, bounce, ...rest } = spring;
      onChange({ ...rest, [key]: value });
    }
  };
</script>

<Folder title={label} defaultOpen={true} {hint} {onReset} {changed}>
  <div class="dialkit-transition-fields">
    <div class="dialkit-labeled-control dialkit-transition-type">
      <span class="dialkit-labeled-control-label">Type</span>
      <SegmentedControl
        options={[
          { value: 'simple', label: 'Time' },
          { value: 'advanced', label: 'Physics' },
        ]}
        value={mode}
        onChange={handleModeChange}
      />
    </div>

    <SpringVisualization {spring} isSimpleMode={isSimpleMode} />

    {#if isSimpleMode}
      <Slider
        label="Duration"
        value={spring.visualDuration ?? 0.3}
        onChange={(v) => handleUpdate('visualDuration', v)}
        min={0.1}
        max={5}
        step={0.05}
        unit="s"
        hint={HINTS.springDuration}
        resetTo={() => startOf('visualDuration')}
      />
      <Slider
        label="Bounce"
        value={spring.bounce ?? 0.2}
        onChange={(v) => handleUpdate('bounce', v)}
        min={0}
        max={1}
        step={0.05}
        hint={HINTS.bounce}
        resetTo={() => startOf('bounce')}
      />
    {:else}
      <Slider
        label="Stiffness"
        value={spring.stiffness ?? 400}
        onChange={(v) => handleUpdate('stiffness', v)}
        min={1}
        max={1000}
        step={10}
        hint={HINTS.stiffness}
        resetTo={() => startOf('stiffness')}
      />
      <Slider
        label="Damping"
        value={spring.damping ?? 17}
        onChange={(v) => handleUpdate('damping', v)}
        min={1}
        max={100}
        step={1}
        hint={HINTS.damping}
        resetTo={() => startOf('damping')}
      />
      <Slider
        label="Mass"
        value={spring.mass ?? 1}
        onChange={(v) => handleUpdate('mass', v)}
        min={0.1}
        max={10}
        step={0.1}
        hint={HINTS.mass}
        resetTo={() => startOf('mass')}
      />
    {/if}
  </div>
</Folder>
