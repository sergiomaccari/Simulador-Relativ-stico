import { Vector3 } from 'three';
import { apparentPosition, dopplerFactor, measuredPosition } from '../../src/core/minkowski.ts';
import { dopplerMatrix } from '../../src/core/spectrum.ts';
import { renderer, run } from './main.ts';

/** Compara GLSL e CPU nos 60 casos de docs/validacao.md, na placa de quem abre a página. */
const FRAMES = [
  { e: new Vector3(1, 0, 0), n: new Vector3(0, 0, 1) },
  { e: new Vector3(2, -1, 2).normalize(), n: new Vector3(1, 2, 0).normalize() },
];
const lines = [`Renderizador: ${renderer()}`, '', 'β      maior erro relativo'];
let cases = 0;
let failures = 0;
for (const b of [0.25, 0.5, 0.7, 0.9, 0.99]) {
  let worst = 0;
  for (const { e, n } of FRAMES) {
    for (const degrees of [0, 45, 72, 90, 135, 180]) {
      const a = (degrees * Math.PI) / 180;
      const x = n.clone().multiplyScalar(26 * Math.sin(a)).addScaledVector(e, 26 * Math.cos(a));
      const beta = e.clone().multiplyScalar(b);
      const m = run(x.toArray(), beta.toArray(), 'vec4(measuredPosition(x, beta), dopplerFactor(x, beta))');
      const s = run(x.toArray(), beta.toArray(), 'vec4(apparentPosition(x, beta), 1.0)');
      const seen = apparentPosition(x, beta);
      const error = Math.max(
        measuredPosition(x, beta).distanceTo(new Vector3(m[0], m[1], m[2])) / 26,
        seen.distanceTo(new Vector3(s[0], s[1], s[2])) / seen.length(),
        Math.abs(m[3] / dopplerFactor(x, beta) - 1),
      );
      cases++;
      if (!(error < 2e-5)) failures++;
      worst = Math.max(worst, error);
    }
  }
  lines.push(`${b.toFixed(2)}   ${worst.toExponential(1)}`);
}
lines.push('', `${cases - failures} de ${cases} casos dentro da tolerância de 2e-5`);

/** Lê o pixel central do simulador logo depois de ele desenhar um quadro. */
async function centerPixel(query: string): Promise<number[]> {
  const frame = document.createElement('iframe');
  frame.width = '400';
  frame.height = '300';
  frame.src = `/?${query}`;
  document.body.append(frame);
  await new Promise((r) => (frame.onload = r));
  const win = frame.contentWindow!;
  const copy = document.createElement('canvas');
  copy.width = copy.height = 1;
  const g = copy.getContext('2d', { willReadFrequently: true })!;
  const start = performance.now();
  for (;;) {
    await new Promise((r) => win.requestAnimationFrame(r));
    const canvas = win.document.getElementById('scene') as HTMLCanvasElement;
    g.clearRect(0, 0, 1, 1);
    g.drawImage(canvas, canvas.width >> 1, canvas.height >> 1, 1, 1, 0, 0, 1, 1);
    const px = Array.from(g.getImageData(0, 0, 1, 1).data);
    const ready = Number(win.document.documentElement.dataset.quadros) > 5;
    if (ready && px[3] === 255 && Math.max(px[0], px[1], px[2]) > 20) {
      frame.remove();
      return px.slice(0, 3);
    }
    if (performance.now() - start > 15000) throw new Error('o simulador não desenhou');
  }
}

const decode = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const encode = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const white = [0xee, 0xf1, 0xff].map((v) => decode(v / 255));
lines.push('', 'β      cor lida         cor prevista (branco à frente)');
let colorFailures = 0;
for (const [b, stops] of [[0, 0], [0.25, -2], [0.5, -3], [0.7, -5], [0.9, -7]]) {
  const D = Math.sqrt((1 + b) / (1 - b));
  const M = dopplerMatrix(1 / D);
  const gain = D ** 4 * (0.65 - 0.35 * 0.302) * 2 ** stops;
  const expected = [0, 3, 6].map((r) =>
    Math.round(255 * encode(gain * (M[r] * white[0] + M[r + 1] * white[1] + M[r + 2] * white[2]))),
  );
  const read = await centerPixel(`modo=olho&beta=${b}&eixo=x&exposicao=${stops}&painel=0`);
  if (read.some((v, i) => Math.abs(v - expected[i]) > 2)) colorFailures++;
  lines.push(`${b.toFixed(2)}   ${read.join(', ').padEnd(16)} ${expected.join(', ')}`);
}
lines.push('', `${5 - colorFailures} de 5 cores dentro da tolerância de 2 níveis em 255`);
document.getElementById('saida')!.textContent = lines.join('\n');
document.documentElement.dataset.pronto = '1';
