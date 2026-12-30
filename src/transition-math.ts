// Deterministic sampling of transition curves, used for timeline scrubbing.
// Springs use the closed-form damped-harmonic-oscillator solution with
// Motion's own visualDuration/bounce → stiffness/damping mapping, so a
// scrubbed position matches what Motion plays.

import { isEasingConfigValue, isSpringConfigValue } from './store/DialStore';
import type { EasingConfig, SpringConfig, TransitionConfig } from './store/DialStore';

export type SpringParams = { stiffness: number; damping: number; mass: number };

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function isTransitionConfig(value: unknown): value is TransitionConfig {
  return isSpringConfigValue(value) || isEasingConfigValue(value);
}

export function isPhysicsSpring(transition: TransitionConfig): boolean {
  return (
    transition.type === 'spring' &&
    (transition.stiffness !== undefined || transition.damping !== undefined || transition.mass !== undefined)
  );
}

export function springParams(spring: SpringConfig): SpringParams {
  if (isPhysicsSpring(spring)) {
    return { stiffness: spring.stiffness ?? 200, damping: spring.damping ?? 25, mass: spring.mass ?? 1 };
  }
  // Motion's mapping (motion-dom spring generator)
  const visualDuration = Math.max(0.05, spring.visualDuration ?? 0.3);
  const bounce = spring.bounce ?? 0.3;
  const root = (2 * Math.PI) / (visualDuration * 1.2);
  const stiffness = root * root;
  const damping = 2 * Math.min(1, Math.max(0.05, 1 - bounce)) * Math.sqrt(stiffness);
  return { stiffness, damping, mass: 1 };
}

/** Normalized spring position 0 → 1 (may overshoot), starting at rest. */
export function springProgress(t: number, { stiffness, damping, mass }: SpringParams): number {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));

  if (zeta < 0.9999) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
  }
  if (zeta < 1.0001) {
    return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  }
  const wd = w0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -zeta * w0 + wd;
  const r2 = -zeta * w0 - wd;
  return 1 + (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r1 - r2);
}

/** The spring drawing, in its own units. */
const SPRING_GRAPH = { width: 256, height: 140, inset: 9, seconds: 2, steps: 100 };

/** The parts of the spring drawing that never change: its box, with empty
 *  space at each end of the curve, and 21 marks along the bottom edge, one
 *  every 0.1s, with a longer one every half second. */
export const SPRING_GRAPH_BOX = {
  width: SPRING_GRAPH.width,
  viewBox: `-${SPRING_GRAPH.inset} 0 ${SPRING_GRAPH.width + 2 * SPRING_GRAPH.inset} ${SPRING_GRAPH.height}`,
  ticks: Array.from({ length: 21 }, (_, i) =>
    `M${(SPRING_GRAPH.width * i) / 20} ${SPRING_GRAPH.height - 8}v-${i % 5 ? 5 : 11}`).join(' '),
};

/** The spring's first two seconds as a path, and the height it ends at. The
 *  curve is the one timeline scrubbing plays, and its own extremes fill the
 *  middle 60% of the drawing. */
export function springGraph(spring: SpringConfig, isSimpleMode: boolean): { path: string; end: number } {
  const { width, height, seconds, steps } = SPRING_GRAPH;
  const params = springParams(isSimpleMode
    ? { type: 'spring', visualDuration: spring.visualDuration ?? 0.3, bounce: spring.bounce ?? 0.2 }
    : { type: 'spring', stiffness: spring.stiffness ?? 400, damping: spring.damping ?? 17, mass: spring.mass ?? 1 });
  const values = Array.from({ length: steps + 1 }, (_, i) => springProgress((i / steps) * seconds, params));
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const y = (value: number) => height * (0.8 - ((value - min) / range) * 0.6);
  return {
    path: values.map((value, i) => `${i ? 'L' : 'M'} ${(i / steps) * width} ${y(value)}`).join(' '),
    end: y(values[steps]),
  };
}

/** Estimated time for a spring to visually settle (within 0.5% of target). */
export function springSettleDuration(params: SpringParams): number {
  const w0 = Math.sqrt(params.stiffness / params.mass);
  const zeta = params.damping / (2 * Math.sqrt(params.stiffness * params.mass));
  const decay =
    zeta >= 1
      ? zeta * w0 - w0 * Math.sqrt(Math.max(0, zeta * zeta - 1)) // slowest exponent
      : zeta * w0;
  const duration = Math.log(200) / Math.max(decay, 1e-6);
  return round2(clamp(duration, 0.05, 10));
}

/**
 * One physics value (stiffness, damping or mass) held so the spring settles
 * within `cap` seconds: the value stops where the settle time meets the cap.
 * Settle time does not move one way with every value (very low damping
 * swings long, very high damping creeps long), so the crossing is searched
 * between the current value and the requested one. A change that shortens
 * a settle already past the cap is always allowed, since it is the only way
 * back under.
 */
export function clampPhysicsParam(
  current: SpringConfig,
  key: 'stiffness' | 'damping' | 'mass',
  requested: number,
  cap: number
): number {
  const settleWith = (value: number) => springSettleDuration(springParams({ ...current, [key]: value }));
  const requestedSettle = settleWith(requested);
  if (requestedSettle <= cap) return requested;
  const currentValue = springParams(current)[key];
  const currentSettle = settleWith(currentValue);
  if (requestedSettle < currentSettle) return requested;
  if (currentSettle > cap) return currentValue;
  let good = currentValue;
  let bad = requested;
  for (let i = 0; i < 24; i++) {
    const mid = (good + bad) / 2;
    if (settleWith(mid) <= cap) good = mid;
    else bad = mid;
  }
  return good;
}

/**
 * When Motion stops a spring that moves a value by `distance`: once it is
 * within Motion's rest distance of the target and, if it bounces, slower
 * than its rest speed. Both are finer for a small change, such as an
 * opacity or a scale.
 */
export function springRestDuration(params: SpringParams, distance: number): number {
  const size = Math.abs(distance);
  if (size === 0) return 0;
  const granular = size < 5;
  const restDelta = (granular ? 0.005 : 0.5) / size;
  const restSpeed = (granular ? 0.01 : 2) / size;
  const bounces = params.damping < 2 * Math.sqrt(params.stiffness * params.mass);
  for (let t = 0.001; t < 10; t += 0.001) {
    const position = springProgress(t, params);
    if (Math.abs(1 - position) > restDelta) continue;
    // Motion's velocity: the change over the last 5ms, per second.
    if (!bounces || Math.abs(position - springProgress(t - 0.005, params)) / 0.005 <= restSpeed) return Math.round(t * 1000) / 1000;
  }
  return 10;
}

/** Eased progress of a cubic-bezier easing at linear progress p (0–1). */
export function cubicBezierProgress(p: number, [x1, y1, x2, y2]: [number, number, number, number]): number {
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  // Solve the bezier's parameter t for x = p (Newton-Raphson, bisection fallback)
  const sampleX = (t: number) => bezierAxis(t, x1, x2);
  const sampleY = (t: number) => bezierAxis(t, y1, y2);

  let t = p;
  for (let i = 0; i < 8; i++) {
    const x = sampleX(t) - p;
    if (Math.abs(x) < 1e-5) return sampleY(t);
    const dx = bezierAxisDerivative(t, x1, x2);
    if (Math.abs(dx) < 1e-6) break;
    t -= x / dx;
  }

  let lo = 0;
  let hi = 1;
  t = p;
  while (hi - lo > 1e-5) {
    if (sampleX(t) < p) lo = t;
    else hi = t;
    t = (lo + hi) / 2;
  }
  return sampleY(t);
}

function bezierAxis(t: number, a1: number, a2: number): number {
  return ((1 - 3 * a2 + 3 * a1) * t * t * t) + ((3 * a2 - 6 * a1) * t * t) + (3 * a1 * t);
}

function bezierAxisDerivative(t: number, a1: number, a2: number): number {
  return 3 * (1 - 3 * a2 + 3 * a1) * t * t + 2 * (3 * a2 - 6 * a1) * t + 3 * a1;
}

export type ResolvedClipTransition = {
  /** Motion-ready transition with its duration driven by the clip length. */
  transition: TransitionConfig;
  /** Effective clip duration — the bar length. Derived for physics springs. */
  duration: number;
  /** Physics springs have emergent duration; the bar is derived, not resizable. */
  isPhysics: boolean;
};

// The bar IS the duration: time-mode springs get visualDuration from the
// clip length, easings get duration from it, and physics springs derive
// the clip length from their settle time.
export function resolveClipTransition(
  raw: TransitionConfig,
  clipDuration: number
): ResolvedClipTransition {
  const safeDuration = Math.max(0.05, clipDuration);

  if (raw.type === 'easing') {
    return {
      transition: { ...raw, duration: safeDuration } as EasingConfig,
      duration: safeDuration,
      isPhysics: false,
    };
  }
  if (isPhysicsSpring(raw)) {
    return {
      transition: raw,
      duration: springSettleDuration(springParams(raw)),
      isPhysics: true,
    };
  }
  return {
    transition: { type: 'spring', bounce: raw.bounce ?? 0.2, visualDuration: safeDuration },
    duration: safeDuration,
    isPhysics: false,
  };
}

/**
 * Eased progress of a clip's transition at `elapsed` seconds after its start.
 * Springs keep evolving past the bar (bounce tail) and converge to 1;
 * easings clamp at 1. May overshoot 1 for bouncy curves.
 */
export function transitionProgress(
  elapsed: number,
  duration: number,
  transition: TransitionConfig | undefined
): number {
  if (elapsed <= 0) return 0;
  if (!transition) {
    return duration > 0 ? Math.min(1, elapsed / duration) : 1;
  }
  if (transition.type === 'easing') {
    return cubicBezierProgress(Math.min(1, duration > 0 ? elapsed / duration : 1), transition.ease);
  }
  const params = springParams(transition);
  // Snap to done once settled so late samples are exactly 1
  if (elapsed >= springSettleDuration(params)) return 1;
  return springProgress(elapsed, params);
}
