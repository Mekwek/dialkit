import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ballDrag, circlePaths, fitAngle, projectToBall, ringArc, ringDrag, rollDirection, snapAngle, wrapDegrees, BALL_CIRCLES } from './trackball';
import { DialStore, resolveDialValues, type DialConfig } from './store/DialStore';

const FRONT = { x: 0, y: 0, z: 1 };
const UP = { x: 0, y: 1, z: 0 };
const near = (a: number, b: number, within = 1e-9) => assert.ok(Math.abs(a - b) <= within, `${a} is not ${b}`);

describe('trackball', () => {
  it('shows the scene as the camera sees it', () => {
    // A camera on the right sees the front on its left.
    near(projectToBall(FRONT, { turn: 90, tilt: 0, roll: 0 }).x, -1);
    // From above, the front is at the bottom and the pole faces the viewer.
    near(projectToBall(FRONT, { turn: 0, tilt: 90, roll: 0 }).y, -1);
    near(projectToBall(UP, { turn: 30, tilt: 90, roll: 0 }).z, 1);
    // A positive roll turns the picture counterclockwise.
    near(projectToBall(UP, { turn: 0, tilt: 0, roll: 90 }).x, -1);
    near(projectToBall(FRONT, { turn: 180, tilt: 0, roll: 0 }).z, -1);
  });

  it('keeps the middle of the ball under the pointer, at any roll', () => {
    for (const roll of [0, 35, 90, -120]) {
      const { turn, tilt } = ballDrag(0.01, 0.02, { turn: 0, tilt: 0, roll });
      const point = projectToBall(FRONT, { turn, tilt, roll });
      near(point.x, 0.01, 1e-4);
      near(-point.y, 0.02, 1e-4);
    }
  });

  it('shows an object as its X, Y and Z rotations turn it', () => {
    const at = (point: typeof FRONT, turn: number, tilt: number, roll: number) => projectToBall(point, { turn, tilt, roll }, 'object');
    near(at(FRONT, 90, 0, 0).x, 1);
    near(at(FRONT, 0, 90, 0).y, -1);
    near(at(UP, 0, 0, 90).x, -1);
    // The roll spins it around its own front, which stays in place.
    near(at(FRONT, 40, 20, 75).x, at(FRONT, 40, 20, 0).x);
    near(at(FRONT, 40, 20, 75).y, at(FRONT, 40, 20, 0).y);
    // Roll, then turn, then tilt: up goes left, then to the front, then down.
    near(at(UP, 90, 90, 90).y, -1);
  });

  it('keeps the middle of an object under the pointer, upside down too', () => {
    for (const roll of [0, 35, -120]) {
      for (const [turn, tilt] of [[0, 0], [180, 180]]) {
        const start = { turn, tilt, roll };
        const move = ballDrag(0.01, 0.02, start, 'object');
        const point = projectToBall(FRONT, { turn: turn + move.turn, tilt: tilt + move.tilt, roll }, 'object');
        near(point.x, 0.01, 1e-3);
        near(-point.y, 0.02, 1e-3);
      }
    }
  });

  it('rolls an object with the pointer, from behind too', () => {
    for (const turns of ['view', 'object'] as const) {
      for (const [turn, tilt] of [[0, 0], [180, 0], [-180, 0], [0, 180], [180, 180], [130, 40], [-50, 20]]) {
        const pose = { turn, tilt, roll: 25 };
        const next = { ...pose, roll: 25 + rollDirection(pose, turns) * 10 };
        // The object's own up, seen from the front point's place on screen.
        const angle = (at: typeof pose) => {
          const front = projectToBall(FRONT, at, turns);
          const up = projectToBall(UP, at, turns);
          return Math.atan2(up.y, up.x) * (Math.abs(front.z) > 0.99 || turns === 'view' ? 1 : NaN);
        };
        const moved = wrapDegrees((angle(next) - angle(pose)) * 180 / Math.PI);
        if (Number.isNaN(moved)) assert.equal(rollDirection(pose, turns), projectToBall(FRONT, pose, turns).z < 0 ? -1 : 1);
        else near(moved, 10, 1e-6);
      }
    }
  });

  it('measures the ring counterclockwise, the short way around', () => {
    near(ringDrag({ x: 1, y: 0 }, { x: 0, y: -1 }), 90);
    near(ringDrag({ x: -1, y: -0.01 }, { x: -1, y: 0.01 }), 1.146, 0.001);
  });

  it('goes around a full circle and stops at the ends of a shorter range', () => {
    const circle = { min: -180, max: 180, step: 0.1 };
    assert.equal(fitAngle(190, circle), -170);
    assert.equal(fitAngle(-190, circle), 170);
    assert.equal(fitAngle(180, circle), 180);
    // A range of two circles goes around by one, so the value keeps its sign.
    const wide = { min: -360, max: 360, step: 1 };
    assert.equal(fitAngle(181, wide), 181);
    assert.equal(fitAngle(361, wide), 1);
    assert.equal(fitAngle(-361, wide), -1);
    assert.equal(fitAngle(95, { min: -90, max: 90, step: 0.1 }), 90);
    assert.equal(snapAngle(-0.04, circle), 0);
    assert.ok(!Object.is(snapAngle(-0.04, circle), -0));
    assert.equal(wrapDegrees(-180), 180);
  });

  it('splits a circle where it goes behind the ball', () => {
    const { front, back } = circlePaths(BALL_CIRCLES[0], { turn: 0, tilt: 30, roll: 0 }, 34);
    assert.ok(front.startsWith('M'));
    assert.ok(back.startsWith('M'));
  });

  it('shows a _trackball folder as one control over its own values', () => {
    const id = 'trackball-test';
    const config = { angle: { _trackball: { trim: true, turns: 'object' }, turn: [0, -180, 180, 0.1], tilt: [0, -90, 90, 0.1], roll: [0, -180, 180, 0.1] } } satisfies DialConfig;
    try {
      DialStore.registerPanel(id, 'Camera', config);
      const folder = DialStore.getPanel(id)!.controls[0];
      assert.equal(folder.trackball, true);
      assert.equal(folder.trim, true);
      assert.equal(folder.turns, 'object');
      DialStore.updateValues(id, { 'angle.turn': 40, 'angle.tilt': 10 }, { source: 'user' });
      assert.deepEqual(resolveDialValues(config, DialStore.getValues(id)), { angle: { turn: 40, tilt: 10, roll: 0 } });
    } finally {
      DialStore.unregisterPanel(id);
    }
  });

  it('shows a _trackball folder without its numbers as a plain folder', () => {
    const id = 'trackball-invalid-test';
    const warn = console.warn;
    const warnings: string[] = [];
    console.warn = (message: string) => { warnings.push(message); };
    try {
      DialStore.registerPanel(id, 'Camera', { angle: { _trackball: true, turn: [0, -180, 180], on: true } });
      assert.equal(DialStore.getPanel(id)!.controls[0].trackball, undefined);
      assert.equal(warnings.length, 1);
    } finally {
      console.warn = warn;
      DialStore.unregisterPanel(id);
    }
  });

  it('the ring is highlighted from its top to the dot, on the side it rolls to', () => {
    assert.equal(ringArc(0, 10), '');
    assert.equal(ringArc(90, 10), 'M0 -10A10 10 0 0 0 -10.00 -0.00');
    assert.equal(ringArc(270, 10), 'M0 -10A10 10 0 1 0 10.00 0.00');
    assert.equal(ringArc(-90, 10), 'M0 -10A10 10 0 0 1 10.00 -0.00');
  });
});
