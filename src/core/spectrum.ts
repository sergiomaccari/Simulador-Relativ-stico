/**
 * Reconstrução espectral da cor sob desvio Doppler.
 *
 * Caminho: RGB linear → espectro emitido → desvio → resposta do olho (CIE 1931,
 * ajuste de Wyman et al., 2013) → XYZ → RGB linear. Tudo é linear em RGB, então
 * cada desvio s = λ_obs/λ_emit = 1/D colapsa numa matriz 3×3, tabelada aqui e
 * lida pelo fragment shader.
 *
 * Partição do brilho: I_obs(λ) = D⁵ I_emit(Dλ). A tabela guarda D · I_emit(Dλ),
 * que preserva a energia integrada; o shader aplica D⁴ (holofote) à parte.
 *
 * Espectros disponíveis:
 *  - 'sol': corpo negro a 6504 K refletido por superfícies com três faixas de
 *    refletância que somam 1. Há emissão no infravermelho e no ultravioleta.
 *  - 'led': três gaussianas estreitas, sem emissão fora do visível.
 */

// ── Curvas CIE 1931 2°: ajuste de Wyman, Sloan e Shirley (2013), Tabela 1 ────
// Cada lóbulo é uma gaussiana enviesada: a largura inversa muda ao cruzar μ.

function lobe(l: number, a: number, mu: number, kLo: number, kHi: number): number {
  const t = (l - mu) * (l < mu ? kLo : kHi);
  return a * Math.exp(-0.5 * t * t);
}

/** x̄(λ), três lóbulos (um deles negativo). */
export function cieX(l: number): number {
  return (
    lobe(l, 0.362, 442.0, 0.0624, 0.0374) +
    lobe(l, 1.056, 599.8, 0.0264, 0.0323) +
    lobe(l, -0.065, 501.1, 0.049, 0.0382)
  );
}

/** ȳ(λ), dois lóbulos. */
export function cieY(l: number): number {
  return lobe(l, 0.821, 568.8, 0.0213, 0.0247) + lobe(l, 0.286, 530.9, 0.0613, 0.0322);
}

/** z̄(λ), dois lóbulos. */
export function cieZ(l: number): number {
  return lobe(l, 1.217, 437.0, 0.0845, 0.0278) + lobe(l, 0.681, 459.0, 0.0385, 0.0725);
}

// ── Espectros de emissão ────────────────────────────────────────────────────

export type SpectrumKind = 'sol' | 'led';

/** Temperatura da fonte do espectro contínuo, em K. */
export const SOURCE_TEMPERATURE = 6504;

/** Segunda constante de radiação, hc/k, em nm·K. */
const C2 = 1.438776877e7;

/** Radiância de corpo negro por comprimento de onda, em unidade arbitrária. */
export function planck(l: number, temperature: number): number {
  return (560 / l) ** 5 / Math.expm1(C2 / (l * temperature));
}

/** Transições entre as faixas azul/verde e verde/vermelha, em nm. */
const EDGE_BLUE = 494;
const EDGE_RED = 589;
const EDGE_WIDTH = 3;

const step = (l: number, edge: number): number => 1 / (1 + Math.exp((edge - l) / EDGE_WIDTH));

/** Refletâncias de base (R, G, B); a soma é 1 em todo comprimento de onda. */
export function reflectance(l: number): [number, number, number] {
  const red = step(l, EDGE_RED);
  const notBlue = step(l, EDGE_BLUE);
  return [red, notBlue - red, 1 - notBlue];
}

/** FWHM de 40 nm → σ = FWHM / (2√(2 ln 2)). */
const SIGMA = 40 / (2 * Math.sqrt(2 * Math.LN2));

/** Comprimentos de onda dominantes das primárias sRGB (R, G, B), em nm. */
const PRIMARY_LAMBDA = [611.4, 549.1, 464.2] as const;

/** Emissão das três componentes de base no comprimento de onda `l`. */
export function emission(kind: SpectrumKind, l: number): [number, number, number] {
  if (kind === 'sol') {
    const b = planck(l, SOURCE_TEMPERATURE);
    const r = reflectance(l);
    return [b * r[0], b * r[1], b * r[2]];
  }
  const g = (mu: number) => Math.exp(-0.5 * ((l - mu) / SIGMA) ** 2);
  return [g(PRIMARY_LAMBDA[0]), g(PRIMARY_LAMBDA[1]), g(PRIMARY_LAMBDA[2])];
}

/** Faixa visível e passo da integração, em nm (regra dos trapézios). */
const LAMBDA_MIN = 360;
const LAMBDA_MAX = 830;
const LAMBDA_STEP = 1;

/** Amostras (λ, x̄, ȳ, z̄) das curvas do olho. */
const CIE_SAMPLES = Array.from(
  { length: (LAMBDA_MAX - LAMBDA_MIN) / LAMBDA_STEP + 1 },
  (_, i) => {
    const l = LAMBDA_MIN + i * LAMBDA_STEP;
    return [l, cieX(l), cieY(l), cieZ(l)] as const;
  },
);

// ── Álgebra de matrizes 3×3 (row-major, 9 números) ──────────────────────────

type Mat3 = number[];

/** XYZ → sRGB linear, branco D65 (matriz de Lindbloom). */
export const XYZ_TO_RGB: Mat3 = [
  3.2404542, -1.5371385, -0.4985314, -0.969266, 1.8760108, 0.041556, 0.0556434, -0.2040259,
  1.0572252,
];

function matMul(a: Mat3, b: Mat3): Mat3 {
  const out = new Array<number>(9).fill(0);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let k = 0; k < 3; k++) sum += a[r * 3 + k] * b[k * 3 + c];
      out[r * 3 + c] = sum;
    }
  }
  return out;
}

function matInverse(m: Mat3): Mat3 {
  const [a, b, c, d, e, f, g, h, i] = m;
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  if (Math.abs(det) < 1e-12) throw new Error('matriz singular na reconstrução espectral');
  const inv = 1 / det;
  return [
    (e * i - f * h) * inv,
    (c * h - b * i) * inv,
    (b * f - c * e) * inv,
    (f * g - d * i) * inv,
    (a * i - c * g) * inv,
    (c * d - a * f) * inv,
    (d * h - e * g) * inv,
    (b * g - a * h) * inv,
    (a * e - b * d) * inv,
  ];
}

/**
 * Matriz cujas COLUNAS são o XYZ de cada componente de base vista com desvio s:
 * ∫ D · I_emit(Dλ) · [x̄, ȳ, z̄](λ) dλ, com D = 1/s.
 */
function basisToXYZ(kind: SpectrumKind, shift: number): Mat3 {
  const D = 1 / shift;
  const out = new Array<number>(9).fill(0);
  for (let i = 0; i < CIE_SAMPLES.length; i++) {
    const [l, x, y, z] = CIE_SAMPLES[i];
    const w = (i === 0 || i === CIE_SAMPLES.length - 1 ? 0.5 : 1) * LAMBDA_STEP * D;
    const e = emission(kind, D * l);
    for (let c = 0; c < 3; c++) {
      out[c] += w * e[c] * x;
      out[3 + c] += w * e[c] * y;
      out[6 + c] += w * e[c] * z;
    }
  }
  return out;
}

/** RGB linear de repouso → pesos das componentes, fixado por C(1) = identidade. */
export const RGB_TO_WEIGHTS: Record<SpectrumKind, Mat3> = {
  sol: matInverse(matMul(XYZ_TO_RGB, basisToXYZ('sol', 1))),
  led: matInverse(matMul(XYZ_TO_RGB, basisToXYZ('led', 1))),
};

/** Transformação RGB→RGB (linear) para o desvio s = λ_obs/λ_emit, sem o D⁴. */
export function dopplerMatrix(shift: number, kind: SpectrumKind = 'sol'): Mat3 {
  return matMul(matMul(XYZ_TO_RGB, basisToXYZ(kind, shift)), RGB_TO_WEIGHTS[kind]);
}

// ── Tabela pré-computada, consumida pelo shader como textura ────────────────

/** Colunas da textura; ímpar, para que s = 1 caia exatamente sobre uma coluna. */
export const LUT_SIZE = 1025;

export const SHIFT_MIN = 1 / 200;
export const SHIFT_MAX = 200;
export const LOG_SHIFT_MIN = Math.log(SHIFT_MIN);
export const LOG_SHIFT_MAX = Math.log(SHIFT_MAX);

/** Textura RGBA float de `LUT_SIZE` × 3: a linha r guarda a linha r de C(s). */
export function buildDopplerLutData(kind: SpectrumKind = 'sol'): Float32Array {
  const data = new Float32Array(LUT_SIZE * 3 * 4);
  for (let i = 0; i < LUT_SIZE; i++) {
    const t = (2 * i - (LUT_SIZE - 1)) / (LUT_SIZE - 1);
    const c = dopplerMatrix(Math.exp(t * LOG_SHIFT_MAX), kind);
    for (let row = 0; row < 3; row++) {
      const o = (row * LUT_SIZE + i) * 4;
      data[o] = c[row * 3];
      data[o + 1] = c[row * 3 + 1];
      data[o + 2] = c[row * 3 + 2];
      data[o + 3] = 1;
    }
  }
  return data;
}
