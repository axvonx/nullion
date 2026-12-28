import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { expect, it } from 'vitest';
import rooms from './rooms.json';

// What the pointer hits, and what the marks are sized by, is measured by the props kit's boxOf, packed into the rooms. A
// drawing puts a part away by shrinking it to a thousandth and parking it 90 units off (`size` in ideas/a6/sketches.js);
// counted, it made the Bounce frog's box run out of the picture, and its brackets gray slabs over Drivers (2026-12-27).
// Every real critter's box, in a browser: dive/boxcheck.mjs.
type BoxOf = (three: typeof THREE, o: THREE.Object3D) => THREE.Box3;

function shipped(): BoxOf {
  const files = [...new Set([rooms.lib, ...Object.values(rooms.rooms).flatMap((r) => r.parts)])];
  const kits = files.map((f) => readFileSync(`public/world/${f}`, 'utf8')).filter((s) => /const boxOf ?=/.test(s));
  expect(kits.length).toBeGreaterThan(0);
  const at = kits[0]!.search(/const NIL ?=/);
  const end = kits[0]!.indexOf('P3.boxOf', at);
  expect(at).toBeGreaterThan(-1);
  expect(end).toBeGreaterThan(at);
  return new Function(`${kits[0]!.slice(at, end)}; return boxOf;`)() as BoxOf;
}

const cube = (size: number, x = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(size, size, size));
  m.position.x = x;
  return m;
};
const width = (o: THREE.Object3D) => shipped()(THREE, o).getSize(new THREE.Vector3()).x;

it('a part shrunk to nothing and parked far off does not stretch a box', () => {
  const frog = new THREE.Group();
  const hand = new THREE.Group();
  hand.add(cube(1));
  frog.add(cube(2), hand);
  hand.position.x = 90;
  hand.scale.setScalar(0.001);
  expect(width(frog)).toBeCloseTo(2);
  hand.position.x = 2; // out again, it counts
  hand.scale.setScalar(1);
  expect(width(frog)).toBeCloseTo(3.5);
});

it('hidden parts do not count, and what is shrunk whole keeps a box', () => {
  const o = new THREE.Group();
  const inner = new THREE.Group();
  const asleep = cube(2, 9);
  asleep.visible = false;
  inner.add(cube(2), asleep);
  o.add(inner);
  expect(width(o)).toBeCloseTo(2);
  inner.scale.setScalar(0.001);
  expect(width(o)).toBeCloseTo(0.002);
});
