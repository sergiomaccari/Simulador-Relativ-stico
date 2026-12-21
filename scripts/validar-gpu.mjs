import { writeFileSync } from 'node:fs';
import { launch, mapLimit } from './navegador.mjs';
import { dopplerMatrix } from '../src/core/spectrum.ts';

const rad = (a) => (a * Math.PI) / 180;
const gam = (b) => 1 / Math.sqrt(1 - b * b);
const fmt = (v, n = 4) => v.toFixed(n).replace('.', ',');
const sci = (v) => v.toExponential(1).replace('.', ',');

const nav = await launch();
const lines = [];
let failures = 0;
const check = (ok) => {
  if (!ok) failures++;
  return ok ? 'ok' : 'FALHOU';
};

try {
  const page = await nav.open('/tests/gpu/index.html');
  await page.waitFor('typeof window.run === "function"');
  const run = (x, beta, expr) =>
    page.evaluate(`run(${JSON.stringify(x)}, ${JSON.stringify(beta)}, ${JSON.stringify(expr)})`);

  lines.push(
    '# Validação numérica do simulador',
    '',
    'Gerado por `npm run validar`. As funções do shader rodam na GPU em precisão simples e são',
    'comparadas com as expressões analíticas, calculadas em precisão dupla. O ponto está a 26',
    'unidades do observador, a um ângulo θ da direção do movimento no referencial do laboratório.',
    'O erro informado é o maior entre quatro: posição medida (dividido por 26), distância vista',
    '(relativo), ângulo visto (dividido por 180°) e D (relativo).',
    '',
    `Renderizador: ${await page.evaluate('renderer()')}.`,
    'O resultado em uma placa gráfica está em `docs/validacao-placa.md`.',
    '',
    '## Geometria e fator Doppler',
    '',
    '| β | θ | x′ medido | teoria | distância vista | teoria | ângulo visto | teoria | D | teoria | maior erro | |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|',
  );
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const evaluateCase = async (b, a, e, n) => {
    const c = Math.cos(rad(a));
    const x = e.map((v, i) => 26 * (c * v + Math.sin(rad(a)) * n[i]));
    const beta = e.map((v) => b * v);
    const m = await run(x, beta, 'vec4(measuredPosition(x, beta), dopplerFactor(x, beta))');
    const s = await run(x, beta, 'vec4(apparentPosition(x, beta), 1.0)');
    const tm = (26 * c) / gam(b);
    const tD = gam(b) * (1 + b * c);
    const ta = (Math.acos(Math.min(1, Math.max(-1, (c + b) / (1 + b * c)))) * 180) / Math.PI;
    const gm = dot(m, e);
    const gr = Math.hypot(s[0], s[1], s[2]);
    const ga = (Math.atan2(dot(s, n), dot(s, e)) * 180) / Math.PI;
    const err = Math.max(
      Math.hypot(gm - tm, dot(m, n) - 26 * Math.sin(rad(a))) / 26,
      Math.abs(gr / (26 * tD) - 1),
      Math.abs(ga - ta) / 180,
      Math.abs(m[3] / tD - 1),
    );
    return { gm, tm, gr, tr: 26 * tD, ga, ta, gD: m[3], tD, err };
  };
  const betas = [0.25, 0.5, 0.7, 0.9, 0.99];
  const angles = [0, 45, 72, 90, 135, 180];
  for (const b of betas) {
    for (const a of angles) {
      const r = await evaluateCase(b, a, [1, 0, 0], [0, 0, 1]);
      lines.push(
        `| ${fmt(b, 2)} | ${a}° | ${fmt(r.gm)} | ${fmt(r.tm)} | ${fmt(r.gr)} | ${fmt(r.tr)} | ${fmt(r.ga, 3)}° | ${fmt(r.ta, 3)}° | ${fmt(r.gD)} | ${fmt(r.tD)} | ${sci(r.err)} | ${check(r.err < 2e-5)} |`,
      );
    }
  }
  lines.push(
    '',
    'Os mesmos casos com o movimento em uma direção oblíqua, (2, −1, 2)/3, e os pontos no plano',
    'dessa direção com (1, 2, 0)/√5:',
    '',
    '| β | maior erro nos seis ângulos | |',
    '|---|---|---|',
  );
  const q = 1 / Math.sqrt(5);
  for (const b of betas) {
    let err = 0;
    for (const a of angles) {
      err = Math.max(err, (await evaluateCase(b, a, [2 / 3, -1 / 3, 2 / 3], [q, 2 * q, 0])).err);
    }
    lines.push(`| ${fmt(b, 2)} | ${sci(err)} | ${check(err < 2e-5)} |`);
  }
  let worst = 0;
  for (const b of betas) {
    for (const a of angles) {
      const x = [26 * Math.cos(rad(a)), 0, 26 * Math.sin(rad(a))];
      const s = await run(x, [b, 0, 0], 'vec4(delayedPosition(x, beta), 1.0)');
      const c = Math.cos(rad(a));
      const delay = (26 * (b * c + Math.sqrt(b * b * c * c + 1 - b * b))) / (1 - b * b);
      worst = Math.max(worst, Math.hypot(s[0] - x[0] - b * delay, s[1], s[2] - x[2]) / delay);
    }
  }
  lines.push(
    '',
    'Exercício não físico (atraso da luz sem contração), nos mesmos 30 casos: maior erro relativo da',
    `posição ${sci(worst)} (${check(worst < 2e-5)}).`,
  );
  await page.close();

  lines.push(
    '',
    '## Cor do branco à frente, lida na tela',
    '',
    'Pixel central do modo Olho do observador, sobre a esfera branca à frente. A exposição é',
    'reduzida para não saturar. A coluna teórica integra o espectro sem usar a tabela do shader.',
    '',
    '| β | D | exposição | RGB na tela | RGB previsto | luminância relativa ao repouso | |',
    '|---|---|---|---|---|---|---|',
  );
  const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const enc = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  const white = [0xee, 0xf1, 0xff].map((v) => lin(v / 255));
  const apply = (M, c) => [0, 3, 6].map((r) => M[r] * c[0] + M[r + 1] * c[1] + M[r + 2] * c[2]);
  const lum = (c) => 0.2126729 * c[0] + 0.7151522 * c[1] + 0.072175 * c[2];
  const light = 0.65 - 0.35 * 0.302;
  const samples = [[0, 0], [0.25, -2], [0.5, -3], [0.7, -5], [0.9, -7]];
  const rows = await mapLimit(samples, 4, async ([b, stops]) => {
    const D = Math.sqrt((1 + b) / (1 - b));
    const app = await nav.open(
      `/?modo=olho&beta=${b}&eixo=x&exposicao=${stops}&painel=0`,
      { width: 400, height: 300 },
    );
    await app.waitFor('Number(document.documentElement.dataset.quadros) > 5');
    const png = await app.screenshot();
    const px = await app.evaluate(`(async () => {
      const img = new Image();
      img.src = 'data:image/png;base64,${png.toString('base64')}';
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0);
      return Array.from(g.getImageData(img.width >> 1, img.height >> 1, 1, 1).data).slice(0, 3);
    })()`);
    if (app.errors.length) throw new Error(app.errors.join('\n'));
    await app.close();
    const radiance = apply(dopplerMatrix(1 / D), white).map((v) => v * D ** 4);
    const expected = radiance.map((v) => Math.round(255 * enc(Math.min(1, v * light * 2 ** stops))));
    const ok = expected.every((v, i) => Math.abs(v - px[i]) <= 2);
    return (
      `| ${fmt(b, 2)} | ${fmt(D, 3)} | 2^${stops} | ${px.join(', ')} | ${expected.join(', ')} | ${fmt(lum(radiance) / lum(white), 2)} | ${check(ok)} |`
    );
  });
  lines.push(...rows);
} finally {
  await nav.close();
}

writeFileSync(new URL('../docs/validacao.md', import.meta.url), lines.join('\n') + '\n');
console.log(lines.join('\n'));
if (failures) {
  console.error(`${failures} caso(s) fora da tolerância`);
  process.exit(1);
}
