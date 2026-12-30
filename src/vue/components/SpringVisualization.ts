import { defineComponent, h, computed, type PropType } from 'vue';
import type { SpringConfig } from '../../store/DialStore';
import { SPRING_GRAPH_BOX, springGraph } from '../../transition-math';

export const SpringVisualization = defineComponent({
  name: 'DialKitSpringVisualization',
  props: {
    spring: {
      type: Object as PropType<SpringConfig>,
      required: true,
    },
    isSimpleMode: {
      type: Boolean,
      required: true,
    },
  },
  setup(props) {
    const graph = computed(() => springGraph(props.spring, props.isSimpleMode));
    return () => h('svg', {
      viewBox: SPRING_GRAPH_BOX.viewBox,
      preserveAspectRatio: 'none',
      class: 'dialkit-spring-viz',
      role: 'img',
      'aria-label': 'Spring response curve',
    }, [
      h('line', { class: 'dialkit-spring-guide', x1: 0, x2: SPRING_GRAPH_BOX.width, y1: graph.value.end, y2: graph.value.end }),
      h('path', { class: 'dialkit-spring-curve', d: graph.value.path }),
      h('path', { class: 'dialkit-spring-ticks', d: SPRING_GRAPH_BOX.ticks }),
    ]);
  },
});
