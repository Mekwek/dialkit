import { SpringConfig } from '../store/DialStore';
import { SPRING_GRAPH_BOX, springGraph } from '../transition-math';

interface SpringVisualizationProps {
  spring: SpringConfig;
  isSimpleMode: boolean;
}

export function SpringVisualization({ spring, isSimpleMode }: SpringVisualizationProps) {
  const { path, end } = springGraph(spring, isSimpleMode);
  return (
    <svg viewBox={SPRING_GRAPH_BOX.viewBox} preserveAspectRatio="none" className="dialkit-spring-viz" role="img" aria-label="Spring response curve">
      <line className="dialkit-spring-guide" x1={0} x2={SPRING_GRAPH_BOX.width} y1={end} y2={end} />
      <path className="dialkit-spring-curve" d={path} />
      <path className="dialkit-spring-ticks" d={SPRING_GRAPH_BOX.ticks} />
    </svg>
  );
}
