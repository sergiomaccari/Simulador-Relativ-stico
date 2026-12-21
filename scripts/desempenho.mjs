import { cpus } from 'node:os';
import { launch } from './navegador.mjs';

const nav = await launch();
try {
  const count = 'Number(document.documentElement.dataset.quadros)';
  for (const [width, height] of [[1280, 720], [1920, 1080]]) {
    const page = await nav.open('/?modo=olho&beta=0.7', { width, height });
    await page.waitFor(`${count} > 10`);
    const rates = [];
    for (let i = 0; i < 5; i++) {
      const r = await page.evaluate(`(async () => {
        const n = ${count}, t = performance.now();
        await new Promise((r) => setTimeout(r, 2000));
        return (${count} - n) / (performance.now() - t) * 1000;
      })()`);
      rates.push(r);
    }
    const mean = rates.reduce((a, b) => a + b) / rates.length;
    const sd = Math.sqrt(rates.reduce((a, b) => a + (b - mean) ** 2, 0) / (rates.length - 1));
    console.log(`${width}x${height}: ${mean.toFixed(1)} ± ${sd.toFixed(1)} quadros/s (5 janelas de 2 s)`);
    await page.close();
  }
  console.log(`renderização por software (SwiftShader), ${cpus()[0].model}, ${cpus().length} threads`);
} finally {
  await nav.close();
}
