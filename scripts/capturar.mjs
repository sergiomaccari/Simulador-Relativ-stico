import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, mapLimit } from './navegador.mjs';

const out = process.argv[2] ?? 'docs/figuras';
const only = process.argv.slice(3);

/** nome do arquivo → cena. Tudo o que é "visto" usa a câmera no observador. */
const SCENES = {
  'lab-repouso': 'modo=lab&beta=0&vista=0&doppler=0&holofote=0&painel=0',
  'lab-medido': 'modo=lab&beta=0.7&vista=0&doppler=0&holofote=0&painel=0',
  'olho-frente-repouso': 'modo=olho&beta=0&eixo=x&painel=0',
  'olho-frente-medido': 'modo=olho&beta=0.7&eixo=x&vista=0&doppler=0&holofote=0&painel=0',
  'olho-frente-visto': 'modo=olho&beta=0.7&eixo=x&vista=1&doppler=0&holofote=0&painel=0',
  'olho-frente-completo': 'modo=olho&beta=0.7&eixo=x&vista=1&exposicao=-4&painel=0',
  'olho-lado-medido': 'modo=olho&beta=0.7&eixo=x&giro=-90&vista=0&doppler=0&holofote=0&painel=0',
  'olho-lado-visto': 'modo=olho&beta=0.7&eixo=x&giro=-90&vista=1&doppler=0&holofote=0&painel=0',
  'olho-lado-completo': 'modo=olho&beta=0.7&eixo=x&giro=-90&vista=1&painel=0',
};

/** Recorte das cenas de laboratório, que ocupam só o meio da tela. */
const LAB = { width: 1800, height: 1125, clip: { x: 300, y: 310, width: 1200, height: 675 } };

const nav = await launch();
try {
  const jobs = [];
  mkdirSync(out, { recursive: true });
  for (const [name, query] of Object.entries(SCENES)) {
    if (only.length && !only.includes(name)) continue;
    jobs.push({ file: join(out, `${name}.png`), query, view: name.startsWith('lab') ? LAB : {} });
  }
  await mapLimit(jobs, 4, async ({ file, query, view }) => {
    const page = await nav.open(`/?${query}`, view);
    await page.waitFor('Number(document.documentElement.dataset.quadros) > 5');
    writeFileSync(file, await page.screenshot(view.clip));
    if (page.errors.length) throw new Error(page.errors.join('\n'));
    await page.close();
    console.log(file);
  });
} finally {
  await nav.close();
}
