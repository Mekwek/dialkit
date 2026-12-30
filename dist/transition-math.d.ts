import { T as TransitionConfig, S as SpringConfig } from './DialStore-Bf1-XuXm.js';
import './dial-pad.js';
import './anchor.js';
import './pictures.js';
import './background.js';

type SpringParams = {
    stiffness: number;
    damping: number;
    mass: number;
};
declare function round2(value: number): number;
declare function clamp(value: number, min: number, max: number): number;
declare function isTransitionConfig(value: unknown): value is TransitionConfig;
declare function isPhysicsSpring(transition: TransitionConfig): boolean;
declare function springParams(spring: SpringConfig): SpringParams;
/** Normalized spring position 0 → 1 (may overshoot), starting at rest. */
declare function springProgress(t: number, { stiffness, damping, mass }: SpringParams): number;
/** The parts of the spring drawing that never change: its box, with empty
 *  space at each end of the curve, and 21 marks along the bottom edge, one
 *  every 0.1s, with a longer one every half second. */
declare const SPRING_GRAPH_BOX: {
    width: number;
    viewBox: string;
    ticks: string;
};
/** The spring's first two seconds as a path, and the height it ends at. The
 *  curve is the one timeline scrubbing plays, and its own extremes fill the
 *  middle 60% of the drawing. */
declare function springGraph(spring: SpringConfig, isSimpleMode: boolean): {
    path: string;
    end: number;
};
/** Estimated time for a spring to visually settle (within 0.5% of target). */
declare function springSettleDuration(params: SpringParams): number;
/**
 * One physics value (stiffness, damping or mass) held so the spring settles
 * within `cap` seconds: the value stops where the settle time meets the cap.
 * Settle time does not move one way with every value (very low damping
 * swings long, very high damping creeps long), so the crossing is searched
 * between the current value and the requested one. A change that shortens
 * a settle already past the cap is always allowed, since it is the only way
 * back under.
 */
declare function clampPhysicsParam(current: SpringConfig, key: 'stiffness' | 'damping' | 'mass', requested: number, cap: number): number;
/**
 * When Motion stops a spring that moves a value by `distance`: once it is
 * within Motion's rest distance of the target and, if it bounces, slower
 * than its rest speed. Both are finer for a small change, such as an
 * opacity or a scale.
 */
declare function springRestDuration(params: SpringParams, distance: number): number;
/** Eased progress of a cubic-bezier easing at linear progress p (0–1). */
declare function cubicBezierProgress(p: number, [x1, y1, x2, y2]: [number, number, number, number]): number;
type ResolvedClipTransition = {
    /** Motion-ready transition with its duration driven by the clip length. */
    transition: TransitionConfig;
    /** Effective clip duration — the bar length. Derived for physics springs. */
    duration: number;
    /** Physics springs have emergent duration; the bar is derived, not resizable. */
    isPhysics: boolean;
};
declare function resolveClipTransition(raw: TransitionConfig, clipDuration: number): ResolvedClipTransition;
/**
 * Eased progress of a clip's transition at `elapsed` seconds after its start.
 * Springs keep evolving past the bar (bounce tail) and converge to 1;
 * easings clamp at 1. May overshoot 1 for bouncy curves.
 */
declare function transitionProgress(elapsed: number, duration: number, transition: TransitionConfig | undefined): number;

export { type ResolvedClipTransition, SPRING_GRAPH_BOX, type SpringParams, clamp, clampPhysicsParam, cubicBezierProgress, isPhysicsSpring, isTransitionConfig, resolveClipTransition, round2, springGraph, springParams, springProgress, springRestDuration, springSettleDuration, transitionProgress };
