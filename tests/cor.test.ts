import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDopplerLutData,
  dopplerMatrix,
  LUT_SIZE,
  LOG_SHIFT_MAX,
  planck,
  cieX,
  cieY,
  cieZ,
  reflectance,
  RGB_TO_WEIGHTS,
  SOURCE_TEMPERATURE,
  XYZ_TO_RGB,
  type SpectrumKind,
} from '../src/core/spectrum.ts';

const KINDS: SpectrumKind[] = ['sol', 'led'];
const apply = (m: number[], c: number[]) =>
  [0, 1, 2].map((r) => m[r * 3] * c[0] + m[r * 3 + 1] * c[1] + m[r * 3 + 2] * c[2]);
const luminance = (c: number[]) => 0.2126729 * c[0] + 0.7151522 * c[1] + 0.072175 * c[2];

function fromLut(data: Float32Array, shift: number): number[] {
  const x = ((Math.log(shift) + LOG_SHIFT_MAX) / (2 * LOG_SHIFT_MAX)) * (LUT_SIZE - 1);
  const i = Math.min(Math.floor(x), LUT_SIZE - 2);
  const f = x - i;
  return Array.from({ length: 9 }, (_, k) => {
    const o = Math.floor(k / 3) * LUT_SIZE * 4 + (k % 3);
    return data[o + i * 4] * (1 - f) + data[o + (i + 1) * 4] * f;
  });
}

test('repouso: a tabela devolve exatamente a cor original', () => {
  const identity = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  for (const kind of KINDS) {
    fromLut(buildDopplerLutData(kind), 1).forEach((v, i) =>
      assert.ok(Math.abs(v - identity[i]) < 1e-7),
    );
  }
});

test('refletâncias somam 1 e toda cor de tela tem pesos não negativos', () => {
  for (let l = 200; l < 3000; l += 7) {
    const r = reflectance(l);
    assert.ok(Math.abs(r[0] + r[1] + r[2] - 1) < 1e-12);
  }
  for (const w of RGB_TO_WEIGHTS.sol) assert.ok(w >= 0);
});

test('corpo negro com desvio D é corpo negro a D·T', () => {
  const xyz = (f: (l: number) => number) => {
    const s = [0, 0, 0];
    for (let l = 360; l <= 830; l++) {
      s[0] += f(l) * cieX(l);
      s[1] += f(l) * cieY(l);
      s[2] += f(l) * cieZ(l);
    }
    return s;
  };
  const white = apply(RGB_TO_WEIGHTS.sol, [1, 1, 1]);
  assert.ok(white.every((w) => w > 0));
  for (const D of [0.5, 0.8, 1.29, 1.7, 2.38, 4.36]) {
    const inv = invert(RGB_TO_WEIGHTS.sol);
    const flat = apply(inv, [1, 1, 1]);
    const got = apply(dopplerMatrix(1 / D, 'sol'), flat).map((v) => v * D ** 4);
    const exact = apply(
      XYZ_TO_RGB,
      xyz((l) => planck(l, D * SOURCE_TEMPERATURE)),
    );
    got.forEach((v, i) => assert.ok(Math.abs(v / exact[i] - 1) < 2e-3, `D=${D} ${v} ${exact[i]}`));
  }
});

test('holofote: o branco à frente fica mais luminoso com β, e atrás, menos', () => {
  let front = 1;
  let back = 1;
  for (const b of [0.1, 0.25, 0.4, 0.7, 0.9]) {
    const D = Math.sqrt((1 + b) / (1 - b));
    const f = luminance(apply(dopplerMatrix(1 / D), [1, 1, 1])) * D ** 4;
    const r = luminance(apply(dopplerMatrix(D), [1, 1, 1])) / D ** 4;
    assert.ok(f > front && r < back);
    front = f;
    back = r;
  }
});

test('interpolação da tabela: erro absoluto abaixo de 0,01 (cor de repouso = 1)', () => {
  for (const kind of KINDS) {
    const data = buildDopplerLutData(kind);
    for (let s = 0.3; s < 3.4; s *= 1.0137) {
      const a = fromLut(data, s);
      const b = dopplerMatrix(s, kind);
      a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 0.01, `${kind} s=${s}`));
    }
  }
});

function invert(m: number[]): number[] {
  const [a, b, c, d, e, f, g, h, i] = m;
  const D = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  return [
    e * i - f * h, c * h - b * i, b * f - c * e,
    f * g - d * i, a * i - c * g, c * d - a * f,
    d * h - e * g, b * g - a * h, a * e - b * d,
  ].map((v) => v / D);
}
