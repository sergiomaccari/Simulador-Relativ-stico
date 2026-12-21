import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import {
  gamma,
  measuredPosition,
  apparentPosition,
  dopplerFactor,
} from '../src/core/minkowski.ts';

const BETAS = [0.1, 0.25, 0.5, 0.7, 0.9, 0.99, 0.9999];
const deg = (a: number) => (a * Math.PI) / 180;
const close = (a: number, b: number, tol = 1e-12) =>
  assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} != ${b}`);

/** Direções e velocidades variadas, reprodutíveis. */
function* cases(n: number): Generator<[Vector3, Vector3]> {
  let seed = 12345;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const dir = () => {
    const z = 2 * rnd() - 1;
    const p = 2 * Math.PI * rnd();
    const r = Math.sqrt(1 - z * z);
    return new Vector3(r * Math.cos(p), r * Math.sin(p), z);
  };
  for (let i = 0; i < n; i++) {
    yield [dir().multiplyScalar(1 + 50 * rnd()), dir().multiplyScalar(0.99 * rnd())];
  }
}

test('contração: comprimento paralelo L0/γ e transversal intacto', () => {
  for (const b of BETAS) {
    const beta = new Vector3(b, 0, 0);
    const r = measuredPosition(new Vector3(10, 3, -4), beta);
    close(r.x, 10 / gamma(b));
    close(r.y, 3);
    close(r.z, -4);
  }
});

test('posição vista: a luz emitida ali chega ao observador em t = 0', () => {
  for (const [x, beta] of cases(5000)) {
    const seen = apparentPosition(x, beta);
    const later = seen.clone().addScaledVector(beta, -seen.length());
    assert.ok(later.distanceTo(measuredPosition(x, beta)) < 1e-9 * (1 + seen.length()));
  }
});

test('aberração: cos θ′ = (cos θ + β)/(1 + β cos θ)', () => {
  for (const b of BETAS) {
    for (let a = 0; a <= 180; a += 15) {
      const x = new Vector3(Math.cos(deg(a)), Math.sin(deg(a)), 0).multiplyScalar(26);
      const r = apparentPosition(x, new Vector3(b, 0, 0));
      close(r.x / r.length(), (Math.cos(deg(a)) + b) / (1 + b * Math.cos(deg(a))), 1e-9);
    }
  }
});

test('Doppler: frente, trás, transversal e direção aparente', () => {
  for (const b of BETAS) {
    const beta = new Vector3(b, 0, 0);
    close(dopplerFactor(new Vector3(5, 0, 0), beta), Math.sqrt((1 + b) / (1 - b)), 1e-10);
    close(dopplerFactor(new Vector3(-5, 0, 0), beta), Math.sqrt((1 - b) / (1 + b)), 1e-10);
    close(dopplerFactor(new Vector3(0, 5, 0), beta), gamma(b));
  }
  for (const [x, beta] of cases(5000)) {
    const n = apparentPosition(x, beta).normalize();
    const D = 1 / (gamma(beta.length()) * (1 - beta.dot(n)));
    assert.ok(Math.abs(dopplerFactor(x, beta) / D - 1) < 1e-9);
  }
});

test('regressão: cone a 72° com β = 0,7 é visto com D = 1,703', () => {
  const x = new Vector3(26 * Math.cos(deg(72)), 0, 26 * Math.sin(deg(72)));
  close(dopplerFactor(x, new Vector3(0.7, 0, 0)), 1.7032, 1e-4);
});

test('esfera em movimento tem contorno aparente circular (Penrose)', () => {
  const beta = new Vector3(0.9, 0, 0);
  const center = new Vector3(4, 9, 3);
  const radius = 2;
  const d = center.length();
  const axis = center.clone().normalize();
  const u = new Vector3(0, 0, 1).cross(axis).normalize();
  const v = axis.clone().cross(u);
  const alpha = Math.asin(radius / d);
  const dirs = Array.from({ length: 36 }, (_, i) => {
    const p = deg(10 * i);
    const rim = axis
      .clone()
      .multiplyScalar(Math.cos(alpha))
      .addScaledVector(u, Math.sin(alpha) * Math.cos(p))
      .addScaledVector(v, Math.sin(alpha) * Math.sin(p));
    return apparentPosition(rim, beta).normalize();
  });
  const normal = dirs[12].clone().sub(dirs[0]).cross(dirs[24].clone().sub(dirs[0])).normalize();
  const c0 = normal.dot(dirs[0]);
  for (const n of dirs) assert.ok(Math.abs(normal.dot(n) - c0) < 1e-12);
});

test('cubo pequeno e distante, visto de lado, parece girado de arcsen β (Terrell)', () => {
  for (const b of [0.3, 0.6, 0.9]) {
    const beta = new Vector3(b, 0, 0);
    const h = 1e-4;
    const at = (dx: number, dz: number) => {
      const cos = -b;
      const sin = Math.sqrt(1 - b * b);
      const p = new Vector3(cos + dx, 0, sin + dz);
      const r = apparentPosition(p, beta);
      return Math.atan2(r.x, r.z);
    };
    const face = Math.abs(at(h, 0) - at(-h, 0));
    const side = Math.abs(at(0, h) - at(0, -h));
    close(side / face, b / Math.sqrt(1 - b * b), 1e-5);
  }
});
