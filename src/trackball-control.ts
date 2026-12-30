import { mountFields, type FieldsProps } from './fields-control';
import { setHint } from './hints';
import { blockLocked } from './lock';
import type { ControlMeta, DialValue } from './store/DialStore';
import { BALL_CIRCLES, ballDrag, circlePaths, fitAngle, projectToBall, ringArc, ringDrag, rollDirection, snapAngle, wrapDegrees, type TrackballPose, type TrackballRange, type TrackballTurns } from './trackball';

/**
 * A `_trackball` folder's children: two or three angles in degrees, in the
 * order turn, tilt, roll. Without the third, the ball has no ring.
 */
export type TrackballProps = FieldsProps & {
  /** What the angles turn: the view of a camera, or an object in front of it. Defaults to `view`. */
  turns?: TrackballTurns;
};

type Axis = keyof TrackballPose;
const AXES: readonly Axis[] = ['turn', 'tilt', 'roll'];
/** The angles each part of the drawing moves. */
const PART_AXES = { ball: ['turn', 'tilt'], ring: ['roll'] } as const;

/** The drawing's own units: the square is 100 wide, with 0 in the middle. */
const BALL_RADIUS = 26;
const RING_RADIUS = 38;
/** Degrees an arrow key moves; Shift moves ten times as far. */
const KEY_STEP = 1;
/** Degrees the ring snaps to while Shift is held. */
const RING_SNAP = 15;
/** Pixels a pointer moves before a press is a drag. */
const DRAG_START = 3;

const SVG = 'http://www.w3.org/2000/svg';
let nextId = 0;

function svgElement<K extends keyof SVGElementTagNameMap>(tag: K, className: string, attributes: Record<string, number | string> = {}): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG, tag);
  el.setAttribute('class', className);
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, String(value));
  return el;
}

/**
 * A small ball that turns with a view in 3D, with its angles as number fields
 * beside it. Drag the ball to turn and tilt, or the ring around it to roll.
 * A double click on either puts its angles back to their defaults.
 */
export function mountTrackball(host: HTMLElement, initial: TrackballProps) {
  let props = initial;
  let values = props.values;
  /**
   * The roll the ring highlights, past half a circle either way: a drag or an
   * arrow key that goes over 180 keeps growing it instead of changing sides.
   */
  let shownRoll = 0;
  let drag: {
    id: number;
    part: 'ball' | 'ring';
    last: { x: number; y: number };
    from: { x: number; y: number };
    start: TrackballPose;
    /** The pose before it snaps to each control's step, so a slow drag still moves. */
    pose: TrackballPose;
    /** The pose the controls hold. */
    applied: TrackballPose;
    moved: boolean;
    cancelled: boolean;
    lock?: 'x' | 'y';
  } | undefined;
  /** Whether the last press moved. A quick drag right after a click also ends in a double click, but keeps its pose. */
  let dragged = false;

  /** The fields show the ball's values, and move by the same key step. */
  const fieldProps = (): FieldsProps => ({ ...props, values, units: true, nudge: KEY_STEP, onChange: emit });

  const root = document.createElement('div');
  root.className = 'dialkit-trackball';

  const surface = document.createElement('div');
  surface.className = 'dialkit-trackball-surface';
  const help = document.createElement('span');
  help.className = 'dialkit-pad-instructions';
  help.id = `dialkit-trackball-help-${++nextId}`;
  help.textContent = 'Arrow keys turn and tilt by one degree. Shift moves by ten. Home resets the angles. Hold Shift while dragging to lock a direction.';

  const svg = svgElement('svg', 'dialkit-trackball-view', { viewBox: '-50 -50 100 100' });
  const ring = svgElement('g', 'dialkit-trackball-ring', { tabindex: 0, role: 'slider' });
  const arc = svgElement('path', 'dialkit-trackball-line');
  const knob = svgElement('circle', 'dialkit-trackball-knob', { r: 4 });
  ring.append(
    svgElement('circle', 'dialkit-trackball-ring-line', { r: RING_RADIUS }),
    svgElement('path', 'dialkit-trackball-tick', { d: `M0 ${-RING_RADIUS - 3}V${-RING_RADIUS + 3}` }),
    arc,
    knob,
    svgElement('circle', 'dialkit-trackball-ring-hit', { r: RING_RADIUS }),
  );
  const ball = svgElement('g', 'dialkit-trackball-ball', { tabindex: 0, role: 'group', 'aria-describedby': help.id });
  const circles = BALL_CIRCLES.map(circle => ({
    circle,
    back: svgElement('path', 'dialkit-trackball-line dialkit-trackball-back'),
    front: svgElement('path', 'dialkit-trackball-line'),
  }));
  const point = svgElement('circle', 'dialkit-trackball-point', { r: 4 });
  ball.append(
    svgElement('circle', 'dialkit-trackball-fill', { r: BALL_RADIUS }),
    ...circles.map(({ back }) => back),
    ...circles.map(({ front }) => front),
    point,
  );
  svg.append(ring, ball);
  const parts = { ball, ring };
  surface.append(svg, help);
  const fields = mountFields(root, fieldProps(), false);
  root.append(surface);
  host.append(root);

  const control = (axis: Axis): ControlMeta | undefined =>
    props.controls.filter(child => child.type === 'slider')[AXES.indexOf(axis)];
  const isLocked = (axis: Axis) => {
    const meta = control(axis);
    return meta !== undefined && props.locks?.paths.includes(meta.path) === true;
  };
  /** Ends the guard on a part whose angles are all locked. */
  const unblock: { ball?: () => void; ring?: () => void } = {};
  const rangeOf = ({ min = -180, max = 180, step = 1 }: ControlMeta): TrackballRange => ({ min, max, step });

  function read(source: Record<string, DialValue>): TrackballPose {
    const pose: TrackballPose = { turn: 0, tilt: 0, roll: 0 };
    for (const axis of AXES) {
      const meta = control(axis);
      const value = meta && source[meta.path];
      if (typeof value === 'number') pose[axis] = value;
    }
    return pose;
  }

  function emit(updates: Record<string, DialValue>) {
    values = { ...values, ...updates };
    render();
    props.onChange(updates);
  }

  /** Moves the controls to `pose`. `rolling` is a drag or a key press, which moves the ring from where it is. */
  function commit(pose: TrackballPose, rolling = false) {
    const current = read(values);
    const reached = { ...current };
    const updates: Record<string, DialValue> = {};
    for (const axis of AXES) {
      const meta = control(axis);
      if (!meta || isLocked(axis) || pose[axis] === current[axis]) continue;
      reached[axis] = snapAngle(pose[axis], rangeOf(meta));
      if (reached[axis] !== current[axis]) updates[meta.path] = reached[axis];
    }
    if (Object.keys(updates).length > 0) {
      if (drag) drag.applied = reached;
      if (rolling) shownRoll = (shownRoll + wrapDegrees(reached.roll - current.roll)) % 360;
      emit(updates);
      fields.update(fieldProps());
    }
  }

  function resetPart(part: 'ball' | 'ring') {
    const { turn, tilt, roll } = read(props.defaults);
    commit({ ...read(values), ...(part === 'ball' ? { turn, tilt } : { roll }) });
  }

  function render() {
    const pose = read(values);
    for (const { circle, front, back } of circles) {
      const paths = circlePaths(circle, pose, BALL_RADIUS, props.turns);
      front.setAttribute('d', paths.front);
      back.setAttribute('d', paths.back);
    }
    const front = projectToBall({ x: 0, y: 0, z: 1 }, pose, props.turns);
    point.setAttribute('cx', (front.x * BALL_RADIUS).toFixed(2));
    point.setAttribute('cy', (-front.y * BALL_RADIUS).toFixed(2));
    point.toggleAttribute('data-behind', front.z < 0);
    // A roll set in any other way shows the short side.
    if (Math.abs(wrapDegrees(shownRoll - pose.roll)) > 1e-6) shownRoll = pose.roll;
    const direction = rollDirection(pose, props.turns);
    arc.setAttribute('d', ringArc(direction * shownRoll, RING_RADIUS));
    knob.setAttribute('transform', `rotate(${-direction * pose.roll}) translate(0 ${-RING_RADIUS})`);

    const text = (axis: Axis) => {
      const meta = control(axis);
      return meta ? `${meta.label} ${pose[axis]}` : '';
    };
    ball.setAttribute('aria-label', `${props.label}: ${text('turn')}, ${text('tilt')}`);
    const roll = control('roll');
    ring.style.display = roll ? '' : 'none';
    if (roll) {
      const { min, max } = rangeOf(roll);
      ring.setAttribute('aria-label', `${props.label} ${roll.label}`);
      ring.setAttribute('aria-valuemin', String(min));
      ring.setAttribute('aria-valuemax', String(max));
      ring.setAttribute('aria-valuenow', String(pose.roll));
    }
    setHint(surface, props.hint);
    for (const part of ['ball', 'ring'] as const) {
      if (PART_AXES[part].every(isLocked)) {
        unblock[part] ??= blockLocked(parts[part], () => fields.shake(PART_AXES[part].map(axis => control(axis)!.path)));
      } else {
        unblock[part]?.();
        unblock[part] = undefined;
      }
    }
  }

  function endDrag() {
    if (!drag) return;
    const { id, part } = drag;
    dragged = drag.moved;
    drag = undefined;
    delete surface.dataset.dragging;
    window.removeEventListener('keydown', cancelDrag, true);
    if (parts[part].hasPointerCapture(id)) parts[part].releasePointerCapture(id);
  }

  // Escape restores the starting pose. The pointer stays captured until it's
  // released, so the rest of the movement changes nothing.
  function cancelDrag(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !drag || drag.cancelled) return;
    event.preventDefault();
    event.stopPropagation();
    drag.cancelled = true;
    delete surface.dataset.dragging;
    commit(drag.start);
  }

  function startDrag(event: PointerEvent, part: 'ball' | 'ring') {
    if (event.button !== 0 || drag) return;
    // Commit a typed number first, so the drag starts from the pose shown.
    const active = document.activeElement;
    if (active instanceof HTMLElement && root.contains(active)) active.blur();
    event.preventDefault();
    parts[part].focus({ preventScroll: true });
    const at = { x: event.clientX, y: event.clientY };
    const pose = read(values);
    drag = { id: event.pointerId, part, last: at, from: at, start: pose, pose: { ...pose }, applied: pose, moved: false, cancelled: false };
    // The part captures, not the drawing: a double click goes to the element that captured its presses.
    parts[part].setPointerCapture(event.pointerId);
    window.addEventListener('keydown', cancelDrag, true);
  }

  function moveDrag(event: PointerEvent) {
    if (!drag || drag.cancelled || event.pointerId !== drag.id) return;
    const at = { x: event.clientX, y: event.clientY };
    const fromX = Math.abs(at.x - drag.from.x);
    const fromY = Math.abs(at.y - drag.from.y);
    if (!drag.moved && Math.max(fromX, fromY) < DRAG_START) return;
    drag.moved = true;
    surface.dataset.dragging = drag.part;
    const box = svg.getBoundingClientRect();
    if (!box.width) return;

    if (drag.part === 'ball') {
      let dx = at.x - drag.last.x;
      let dy = at.y - drag.last.y;
      if (event.shiftKey) {
        drag.lock ??= fromX >= fromY ? 'x' : 'y';
        if (drag.lock === 'x') dy = 0;
        else dx = 0;
      } else {
        drag.lock = undefined;
      }
      const radius = box.width * BALL_RADIUS / 100;
      const { turn, tilt } = ballDrag(dx / radius, dy / radius, drag.pose, props.turns);
      if (!isLocked('turn')) drag.pose.turn += turn;
      if (!isLocked('tilt')) drag.pose.tilt += tilt;
    } else {
      const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      const fromMiddle = ({ x, y }: { x: number; y: number }) => ({ x: x - middle.x, y: y - middle.y });
      drag.pose.roll += rollDirection(drag.pose, props.turns) * ringDrag(fromMiddle(drag.last), fromMiddle(at));
    }
    drag.last = at;
    for (const axis of AXES) {
      const meta = control(axis);
      if (meta) drag.pose[axis] = fitAngle(drag.pose[axis], rangeOf(meta));
    }
    const snapped = drag.part === 'ring' && event.shiftKey;
    commit(snapped ? { ...drag.pose, roll: Math.round(drag.pose.roll / RING_SNAP) * RING_SNAP } : drag.pose, true);
  }

  function pressKey(event: KeyboardEvent, part: 'ball' | 'ring') {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const pose = read(values);
    const step = KEY_STEP * (event.shiftKey ? 10 : 1);
    if (event.key === 'Home') {
      resetPart(part);
    } else if (part === 'ball') {
      // Each key moves the ball the way a drag in its direction does.
      const right = Math.sign(ballDrag(1, 0, { ...pose, roll: 0 }, props.turns).turn) * step;
      if (event.key === 'ArrowRight') pose.turn += right;
      else if (event.key === 'ArrowLeft') pose.turn -= right;
      else if (event.key === 'ArrowDown') pose.tilt += step;
      else if (event.key === 'ArrowUp') pose.tilt -= step;
      else return;
      commit(pose, true);
    } else {
      if (event.key === 'ArrowRight' || event.key === 'ArrowUp') pose.roll += step;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') pose.roll -= step;
      else return;
      commit(pose, true);
    }
    event.preventDefault();
    event.stopPropagation();
  }

  for (const part of ['ball', 'ring'] as const) {
    const el = parts[part];
    el.addEventListener('pointerdown', event => startDrag(event, part));
    el.addEventListener('keydown', event => pressKey(event, part));
    el.addEventListener('dblclick', () => { if (!dragged) resetPart(part); });
  }
  svg.addEventListener('pointermove', moveDrag);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    svg.addEventListener(type, event => { if (event.pointerId === drag?.id) endDrag(); });
  }

  render();
  return {
    update(next: TrackballProps) {
      props = next;
      values = next.values;
      // A pose set elsewhere during a drag, such as by a reset, becomes the
      // drag's new starting point instead of being overwritten.
      if (drag) {
        const pose = read(values);
        const { applied } = drag;
        if (AXES.some(axis => pose[axis] !== applied[axis])) {
          drag.pose = { ...pose };
          drag.applied = pose;
        }
      }
      fields.update(fieldProps());
      render();
    },
    destroy() {
      endDrag();
      unblock.ball?.();
      unblock.ring?.();
      fields.destroy();
      setHint(surface, undefined);
      root.remove();
    },
  };
}
