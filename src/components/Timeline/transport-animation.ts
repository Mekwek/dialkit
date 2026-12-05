import { useLayoutEffect, useRef } from 'react';
import { TimelineStore } from '../../store/TimelineStore';

// Parts that follow the playhead (the playhead, its flag, a clip's played
// fill) move through paused element animations over the whole transport:
// a scrub or playback only sets the animations' time, so it changes no
// element and renders nothing. The browser places, shows and labels them.

/** A keyframe at a transport time, in seconds. */
export type TimedKeyframe = Keyframe & { at: number };

/** The flag's time in hundredths of a second, a whole number the flag's
 *  counters show (`.dialkit-timeline-playhead-flag[data-counter]`). */
export const TIME_PROPERTY = '--dial-timeline-hundredths';

let registered = false;

/** Registers the time property once, as an integer, so it animates between
 *  whole numbers and the counters can show it. */
export function registerTimeProperty() {
  if (registered || typeof CSS === 'undefined' || !('registerProperty' in CSS)) return;
  registered = true;
  try {
    CSS.registerProperty({ name: TIME_PROPERTY, syntax: '<integer>', inherits: true, initialValue: '0' });
  } catch {
    // Registered already, by another copy of this module.
  }
}

/**
 * A paused animation of `node` over `total` seconds. Offsets are transport
 * times; two keyframes at one time make a step. The last keyframe holds to
 * the end: without one there, the browser would fill the rest with the
 * element's own style.
 */
export function transportAnimation(node: Element, total: number, frames: TimedKeyframe[]): Animation | null {
  if (!(total > 0) || frames.length === 0) return null;
  const tail = frames[frames.length - 1];
  const all = tail && tail.at < total ? [...frames, { ...tail, at: total }] : frames;
  const animation = node.animate(
    all.map(({ at, ...frame }) => ({ ...frame, offset: Math.min(1, Math.max(0, at / total)) })),
    { duration: total * 1000, fill: 'both', easing: 'linear' }
  );
  animation.pause();
  return animation;
}

/**
 * Builds animations with `build(total)` after each render where `deps`
 * changed, and on a change of the transport's duration, and moves their
 * time to the transport's on every transport change. Outside `rest` (from,
 * to in seconds) the animations do not change, so a time that stays on one
 * side of it does not move them. `onTime` runs with each change too, for
 * work that is not a page change.
 */
export function useTransportAnimations(
  id: string,
  build: (total: number) => (Animation | null)[],
  deps: readonly unknown[],
  onTime?: (time: number) => void,
  rest: readonly [number, number] = [Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY]
) {
  const buildRef = useRef(build);
  buildRef.current = build;
  const onTimeRef = useRef(onTime);
  onTimeRef.current = onTime;
  const restRef = useRef(rest);
  restRef.current = rest;
  useLayoutEffect(() => {
    let total = TimelineStore.getTransport(id).duration;
    let animations = buildRef.current(total);
    let last = Number.NaN;
    const seek = (initial: boolean) => {
      let force = initial;
      const transport = TimelineStore.getTransport(id);
      if (transport.duration !== total) {
        for (const a of animations) a?.cancel();
        total = transport.duration;
        animations = buildRef.current(total);
        force = true;
      }
      const time = transport.time;
      const [from, to] = restRef.current;
      const resting = (last < from && time < from) || (last > to && time > to);
      if (force || !resting) {
        for (const a of animations) if (a) a.currentTime = time * 1000;
        last = time;
      }
      onTimeRef.current?.(time);
    };
    seek(true);
    const stop = TimelineStore.subscribe(id, () => seek(false));
    return () => {
      stop();
      for (const a of animations) a?.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, ...deps]);
}
