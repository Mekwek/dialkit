import { defineComponent, h, onMounted, onUnmounted, ref, type PropType } from 'vue';
import { DialStore } from '../../store/DialStore';
import type { SpringConfig } from '../../store/DialStore';
import { HINTS } from '../../hints';
import { startNumber } from '../../slider-start';
import { Folder } from './Folder';
import { Slider } from './Slider';
import { SegmentedControl } from './SegmentedControl';
import { SpringVisualization } from './SpringVisualization';

export const SpringControl = defineComponent({
  name: 'DialKitSpringControl',
  props: {
    panelId: { type: String, required: true },
    path: { type: String, required: true },
    label: { type: String, required: true },
    spring: {
      type: Object as PropType<SpringConfig>,
      required: true,
    },
    /** Shows a reset button in the header. See Folder.onReset. */
    onReset: Function as PropType<() => void>,
    changed: { type: Boolean, default: false },
    hint: { type: String, required: false },
  },
  emits: ['change'],
  setup(props, { emit }) {
    const mode = ref<'simple' | 'advanced'>(DialStore.getSpringMode(props.panelId, props.path));
    let unsub: (() => void) | undefined;

    onMounted(() => {
      unsub = DialStore.subscribe(props.panelId, () => {
        mode.value = DialStore.getSpringMode(props.panelId, props.path);
      });
    });

    onUnmounted(() => {
      unsub?.();
    });

    const isSimpleMode = () => mode.value === 'simple';

    const cache = {
      simple: props.spring.visualDuration !== undefined ? { ...props.spring } : { type: 'spring' as const, visualDuration: 0.3, bounce: 0.2 },
      advanced: props.spring.stiffness !== undefined ? { ...props.spring } : { type: 'spring' as const, stiffness: 200, damping: 25, mass: 1 },
    };

    const handleModeChange = (nextMode: 'simple' | 'advanced') => {
      if (isSimpleMode()) {
        cache.simple = { ...props.spring };
      } else {
        cache.advanced = { ...props.spring };
      }

      DialStore.updateSpringMode(props.panelId, props.path, nextMode);

      if (nextMode === 'simple') {
        emit('change', cache.simple);
      } else {
        emit('change', cache.advanced);
      }
    };

    const startOf = (key: keyof SpringConfig) => startNumber(props.panelId, props.path, key);

    const handleUpdate = (key: keyof SpringConfig, value: number) => {
      if (isSimpleMode()) {
        const { stiffness, damping, mass, ...rest } = props.spring;
        emit('change', { ...rest, [key]: value });
      } else {
        const { visualDuration, bounce, ...rest } = props.spring;
        emit('change', { ...rest, [key]: value });
      }
    };

    return () => h(Folder, { title: props.label, defaultOpen: true, hint: props.hint, onReset: props.onReset, changed: props.changed }, {
      default: () => [
        h('div', { class: 'dialkit-transition-fields' }, [
          h('div', { class: 'dialkit-labeled-control dialkit-transition-type' }, [
            h('span', { class: 'dialkit-labeled-control-label' }, 'Type'),
            h(SegmentedControl, {
              options: [
                { value: 'simple', label: 'Time' },
                { value: 'advanced', label: 'Physics' },
              ],
              value: mode.value,
              onChange: handleModeChange,
            }),
          ]),
          h(SpringVisualization, { spring: props.spring, isSimpleMode: isSimpleMode() }),
          ...(isSimpleMode()
            ? [
              h(Slider, {
                label: 'Duration',
                value: props.spring.visualDuration ?? 0.3,
                min: 0.1,
                max: 5,
                step: 0.05,
                unit: 's',
                onChange: (next: number) => handleUpdate('visualDuration', next),
                hint: HINTS.springDuration,
                resetTo: () => startOf('visualDuration'),
              }),
              h(Slider, {
                label: 'Bounce',
                value: props.spring.bounce ?? 0.2,
                min: 0,
                max: 1,
                step: 0.05,
                onChange: (next: number) => handleUpdate('bounce', next),
                hint: HINTS.bounce,
                resetTo: () => startOf('bounce'),
              }),
            ]
            : [
              h(Slider, {
                label: 'Stiffness',
                value: props.spring.stiffness ?? 400,
                min: 1,
                max: 1000,
                step: 10,
                onChange: (next: number) => handleUpdate('stiffness', next),
                hint: HINTS.stiffness,
                resetTo: () => startOf('stiffness'),
              }),
              h(Slider, {
                label: 'Damping',
                value: props.spring.damping ?? 17,
                min: 1,
                max: 100,
                step: 1,
                onChange: (next: number) => handleUpdate('damping', next),
                hint: HINTS.damping,
                resetTo: () => startOf('damping'),
              }),
              h(Slider, {
                label: 'Mass',
                value: props.spring.mass ?? 1,
                min: 0.1,
                max: 10,
                step: 0.1,
                onChange: (next: number) => handleUpdate('mass', next),
                hint: HINTS.mass,
                resetTo: () => startOf('mass'),
              }),
            ]),
        ]),
      ],
    });
  },
});
