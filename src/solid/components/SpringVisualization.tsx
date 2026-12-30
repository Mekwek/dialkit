import { createMemo } from 'solid-js';
import type { SpringConfig } from '../../store/DialStore';
import { SPRING_GRAPH_BOX, springGraph } from '../../transition-math';

interface SpringVisualizationProps {
  spring: SpringConfig;
  isSimpleMode: boolean;
}

export function SpringVisualization(props: SpringVisualizationProps) {
  const graph = createMemo(() => springGraph(props.spring, props.isSimpleMode));
  return (
    <svg viewBox={SPRING_GRAPH_BOX.viewBox} preserveAspectRatio="none" class="dialkit-spring-viz" role="img" aria-label="Spring response curve">
      <line class="dialkit-spring-guide" x1={0} x2={SPRING_GRAPH_BOX.width} y1={graph().end} y2={graph().end} />
      <path class="dialkit-spring-curve" d={graph().path} />
      <path class="dialkit-spring-ticks" d={SPRING_GRAPH_BOX.ticks} />
    </svg>
  );
}
