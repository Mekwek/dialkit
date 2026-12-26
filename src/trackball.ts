import { roundValue } from './numeric';

/**
 * The pose a trackball shows, in degrees. The camera moves around the middle
 * of the scene: `turn` is its compass angle, `tilt` how far above (positive)
 * or below it sits, and `roll` how far the picture turns counterclockwise.
 */
export type TrackballPose = { turn: number; tilt: number; roll: number };

/**
 * What the angles turn. `view` is a camera that moves around the scene, as
 * {@link TrackballPose} says. `object` is a thing that turns in front of a
 * still camera: `tilt`, `turn` and `roll` are its X, Y and Z rotations,
 * applied in the Euler order XYZ, so `roll` spins it around its own front.
 */
export type TrackballTurns = 'view' | 'object';

export type TrackballRange = { min: number; max: number; step: number };

/** A point on the ball, seen from the front: Y points up, and `z` above 0 faces the viewer. */
export type BallPoint = { x: number; y: number; z: number };

const TO_RAD = Math.PI / 180;
const TO_DEG = 180 / Math.PI;

/** Turns a point counterclockwise around the axis that faces the viewer. */
function rollPoint({ x, y, z }: BallPoint, roll: number): BallPoint {
  return {
    x: x * Math.cos(roll) - y * Math.sin(roll),
    y: x * Math.sin(roll) + y * Math.cos(roll),
    z,
  };
}

/** Turns a point to the right around the vertical axis, then tilts its front down. */
function turnPoint(point: BallPoint, turn: number, tilt: number): BallPoint {
  const x = point.x * Math.cos(turn) + point.z * Math.sin(turn);
  const depth = point.z * Math.cos(turn) - point.x * Math.sin(turn);
  return {
    x,
    y: point.y * Math.cos(tilt) - depth * Math.sin(tilt),
    z: point.y * Math.sin(tilt) + depth * Math.cos(tilt),
  };
}

/** Where a point of the scene's unit ball appears for `pose`. */
export function projectToBall(point: BallPoint, pose: TrackballPose, turns: TrackballTurns = 'view'): BallPoint {
  const turn = pose.turn * TO_RAD;
  const tilt = pose.tilt * TO_RAD;
  const roll = pose.roll * TO_RAD;
  if (turns === 'object') return turnPoint(rollPoint(point, roll), turn, tilt);
  // The scene appears to turn against the camera, and the picture rolls last.
  return rollPoint(turnPoint(point, -turn, tilt), roll);
}

/**
 * How far a drag of the ball's surface turns and tilts it. The offsets are
 * parts of the ball's radius on screen, with Y pointing down, so the surface
 * at the middle of the ball stays under the pointer, at any roll.
 */
export function ballDrag(dx: number, dy: number, pose: TrackballPose, turns: TrackballTurns = 'view'): { turn: number; tilt: number } {
  if (turns === 'object') {
    // Tilted past a quarter turn, the object is upside down and turns the other way.
    const upright = Math.abs(wrapDegrees(pose.tilt)) <= 90 ? 1 : -1;
    return { turn: dx * upright * TO_DEG, tilt: dy * TO_DEG };
  }
  const angle = pose.roll * TO_RAD;
  const along = dx * Math.cos(angle) - dy * Math.sin(angle);
  const across = dx * Math.sin(angle) + dy * Math.cos(angle);
  return { turn: -along * TO_DEG, tilt: across * TO_DEG };
}

/** The angle, in degrees counterclockwise, from one point to another around the ring's middle. Y points down. */
export function ringDrag(from: { x: number; y: number }, to: { x: number; y: number }): number {
  return wrapDegrees((Math.atan2(from.y, from.x) - Math.atan2(to.y, to.x)) * TO_DEG);
}

/**
 * The way a positive roll goes on screen: 1 counterclockwise, -1 clockwise.
 * An object that faces away from the viewer is seen from behind, so its roll
 * goes the other way. A view's roll turns the picture itself.
 */
export function rollDirection(pose: TrackballPose, turns: TrackballTurns = 'view'): 1 | -1 {
  return turns === 'object' && projectToBall({ x: 0, y: 0, z: 1 }, pose, turns).z < -1e-9 ? -1 : 1;
}

/** The part of the ring from its top to `roll`, up to a full circle either way, as an SVG path. Empty at 0. */
export function ringArc(roll: number, radius: number): string {
  if (roll === 0) return '';
  const angle = roll * TO_RAD;
  const end = `${(-Math.sin(angle) * radius).toFixed(2)} ${(-Math.cos(angle) * radius).toFixed(2)}`;
  return `M0 ${-radius}A${radius} ${radius} 0 ${Math.abs(roll) > 180 ? 1 : 0} ${roll < 0 ? 1 : 0} ${end}`;
}

/** The same angle, above -180 and up to 180. */
export function wrapDegrees(value: number): number {
  const wrapped = value - 360 * Math.ceil((value - 180) / 360);
  // Adding 0 turns -0 into 0.
  return wrapped + 0;
}

/**
 * Keeps an angle in its range. A range of a full circle or more goes around,
 * by as few whole turns as it takes; any other stops at its ends.
 */
export function fitAngle(value: number, { min, max }: TrackballRange): number {
  if (max - min < 360) return Math.max(min, Math.min(max, value));
  if (value > max) return value - 360 * Math.ceil((value - max) / 360);
  if (value < min) return value + 360 * Math.ceil((min - value) / 360);
  return value;
}

/** The angle as its control stores it: in its range, on its step. */
export function snapAngle(value: number, range: TrackballRange): number {
  return roundValue(fitAngle(value, range), range.step, range.min, range.max) + 0;
}

const CIRCLE_STEPS = 72;

/** Great circles of the scene's ball: the equator, and the meridian it crosses at the front point. */
export const BALL_CIRCLES: readonly ((angle: number) => BallPoint)[] = [
  angle => ({ x: Math.sin(angle), y: 0, z: Math.cos(angle) }),
  angle => ({ x: 0, y: Math.sin(angle), z: Math.cos(angle) }),
];

/** A great circle as two SVG paths: the half that faces the viewer, and the half behind the ball. */
export function circlePaths(circle: (angle: number) => BallPoint, pose: TrackballPose, radius: number, turns: TrackballTurns = 'view'): { front: string; back: string } {
  const paths = { front: '', back: '' };
  let last: BallPoint | undefined;
  let side: 'front' | 'back' | undefined;
  const at = (point: BallPoint) => `${(point.x * radius).toFixed(2)} ${(-point.y * radius).toFixed(2)}`;
  for (let index = 0; index <= CIRCLE_STEPS; index++) {
    const point = projectToBall(circle(index / CIRCLE_STEPS * 2 * Math.PI), pose, turns);
    const next = point.z >= 0 ? 'front' : 'back';
    // Where the circle goes behind the ball, both halves meet at the last point.
    if (next !== side) paths[next] += `M${at(last ?? point)}`;
    paths[next] += `L${at(point)}`;
    side = next;
    last = point;
  }
  return paths;
}
