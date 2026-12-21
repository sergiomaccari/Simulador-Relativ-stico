import { availableParallelism } from 'node:os';
import { launch, mapLimit } from './navegador.mjs';
import { apparentPosition, measuredPosition } from '../src/core/minkowski.ts';
import { PerspectiveCamera, Euler, Vector3 } from 'three';

const nav = await launch();
const results = [];
const frames = 'Number(document.documentElement.dataset.quadros)';
const text = (id) => `document.getElementById('${id}').textContent`;

function assert(ok, message) {
  if (!ok) throw new Error(message);
}

async function openApp(query = '', size) {
  // o idioma fica salvo no navegador, compartilhado pelos testes em paralelo
  const page = await nav.open(`/?${query.includes('lang=') ? query : `lang=pt&${query}`}`, size);
  await page.waitFor(`${frames} > 5`);
  const next = async (n = 4) => page.waitFor(`${frames} > ${(await page.evaluate(frames)) + n}`);
  const key = (type, code, k = code) =>
    page.send('Input.dispatchKeyEvent', { type, code, key: k, windowsVirtualKeyCode: code === 'Escape' ? 27 : 0 });
  const mouse = (type, x, y, buttons = 0) =>
    page.send('Input.dispatchMouseEvent', {
      type, x, y, buttons, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1,
    });
  const drag = async (x0, y0, x1, y1) => {
    await mouse('mousePressed', x0, y0, 1);
    for (let i = 1; i <= 5; i++) await mouse('mouseMoved', x0 + ((x1 - x0) * i) / 5, y0 + ((y1 - y0) * i) / 5, 1);
    await mouse('mouseReleased', x1, y1);
  };
  const pixels = async (points) => {
    const png = (await page.screenshot()).toString('base64');
    return page.evaluate(`(async () => {
      const img = new Image(); img.src = 'data:image/png;base64,${png}'; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      return ${JSON.stringify(points)}.map(([x, y]) => Array.from(g.getImageData(x, y, 1, 1).data).slice(0, 3));
    })()`);
  };
  const setPanel = (label, value) =>
    page.evaluate(`(() => {
      const row = [...document.querySelectorAll('.lil-controller')].find((c) =>
        c.querySelector('.lil-name')?.textContent === ${JSON.stringify(label)});
      if (!row) throw new Error('controle ausente: ' + ${JSON.stringify(label)});
      const el = row.querySelector('select, input[type=checkbox], input, button');
      if (el.tagName === 'SELECT') { el.selectedIndex = ${JSON.stringify(value)}; el.dispatchEvent(new Event('change')); }
      else if (el.type === 'checkbox') el.click();
      else if (el.tagName === 'BUTTON') el.click();
      else { el.value = ${JSON.stringify(value)}; el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('blur')); }
    })()`);
  return { ...page, next, key, mouse, drag, pixels, setPanel };
}

const COLUMNS = [0xff6b6b, 0xffa94d, 0xffd43b, 0x69db7c, 0x4dabf7, 0xb197fc, 0xf783ac];

/** Projeta cada coluna com a física da CPU e exige a cor dela naquele pixel. */
async function columnsOnScreen(b, giro, seen) {
  const [w, h] = [1000, 625];
  const app = await openApp(
    `modo=olho&beta=${b}&eixo=x&giro=${giro}&vista=${seen}&doppler=0&holofote=0&painel=0`,
    { width: w, height: h },
  );
  const cam = new PerspectiveCamera(60, w / h, 0.1, 12000);
  cam.quaternion.setFromEuler(new Euler(0, -Math.PI / 2 + (giro * Math.PI) / 180, 0, 'YXZ'));
  cam.updateMatrixWorld();
  const beta = new Vector3(b, 0, 0);
  const expected = [];
  for (let i = 0; i < 7; i++) {
    for (const z of [-14, 14]) {
      const samples = [];
      for (const y of [-6, -4, -2, 0, 1]) {
        const p = (seen ? apparentPosition : measuredPosition)(new Vector3(-24 + 8 * i, y, z), beta);
        if (p.clone().applyMatrix4(cam.matrixWorldInverse).z > -0.5) continue;
        p.project(cam);
        const [px, py] = [Math.round(((p.x + 1) / 2) * w), Math.round(((1 - p.y) / 2) * h)];
        if (px > 1 && px < w - 1 && py > 1 && py < h - 1) samples.push([px, py]);
      }
      if (samples.length) expected.push({ i, z, samples });
    }
  }
  const read = await app.pixels(expected.flatMap((e) => e.samples));
  let k = 0;
  const hidden = [];
  for (const e of expected) {
    const c = COLUMNS[e.i];
    const rgb = [c >> 16, (c >> 8) & 255, c & 255];
    const norm = (v) => v.map((n) => n / Math.max(...v, 1));
    const seenColor = e.samples.map(() => read[k++]).some((px) =>
      Math.max(...px) > 80 && norm(px).every((v, j) => Math.abs(v - norm(rgb)[j]) < 0.06));
    if (!seenColor) hidden.push(`coluna ${e.i} z=${e.z}`);
  }
  await app.close();
  assert(!hidden.length, `ausentes: ${hidden.join(', ')}`);
  return `${expected.length} colunas`;
}

const tests = {
  'laboratório: arrastar gira a câmera e a roda aproxima': async () => {
    const app = await openApp('modo=lab&painel=0');
    const a = await app.screenshot();
    await app.drag(500, 400, 700, 420);
    await app.next(20);
    const b = await app.screenshot();
    await app.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 500, y: 400, deltaX: 0, deltaY: -600 });
    await app.next(20);
    assert(!a.equals(b) && !b.equals(await app.screenshot()), 'a imagem não mudou');
    return app;
  },
  'olho: arrastar gira o olhar e não a velocidade fixa no eixo': async () => {
    const app = await openApp('modo=olho&beta=0.6&eixo=x&painel=0');
    const a = await app.screenshot();
    await app.drag(600, 300, 800, 300);
    await app.next();
    assert(!a.equals(await app.screenshot()), 'a imagem não mudou');
    assert((await app.evaluate(text('hud-beta'))) === '0.6000', 'β mudou');
    return app;
  },
  'olho: arrastar com o dedo gira o olhar': async () => {
    const app = await openApp('modo=olho&beta=0.6&eixo=x&painel=0');
    await app.send('Emulation.setTouchEmulationEnabled', { enabled: true });
    const a = await app.screenshot();
    const touch = (type, x) =>
      app.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: 300 }] });
    await touch('touchStart', 600);
    for (let x = 620; x <= 800; x += 30) await touch('touchMove', x);
    await touch('touchEnd');
    await app.next();
    assert(!a.equals(await app.screenshot()), 'a imagem não mudou');
    return app;
  },
  'primeira pessoa: clique, W, pausa e saída com Esc': async () => {
    const app = await openApp('modo=pessoa&beta=0.6');
    const hidden = `document.getElementById('fp-prompt').classList.contains('hidden')`;
    assert(!(await app.evaluate(hidden)), 'aviso inicial ausente');
    await app.key('keyDown', 'KeyW', 'w');
    await app.next();
    assert((await app.evaluate(text('hud-beta'))) === '0.0000', 'andou sem capturar o mouse');
    await app.key('keyUp', 'KeyW', 'w');
    await app.mouse('mousePressed', 300, 500, 1);
    await app.mouse('mouseReleased', 300, 500);
    await app.waitFor('!!document.pointerLockElement', 5000);
    await app.next();
    assert(await app.evaluate(hidden), 'aviso não sumiu');
    const a = await app.screenshot();
    await app.key('keyDown', 'KeyW', 'w');
    await app.next(20);
    assert((await app.evaluate(text('hud-beta'))) === '0.6000', 'β andando');
    assert((await app.evaluate(text('hud-gamma'))) === '1.250', 'γ andando');
    assert(!a.equals(await app.screenshot()), 'a imagem não mudou');
    await app.key('keyUp', 'KeyW', 'w');
    await app.next();
    assert((await app.evaluate(text('hud-beta'))) === '0.0000', 'β ao soltar');
    await app.evaluate('document.exitPointerLock()');
    await app.waitFor(`!${hidden}`, 5000);
    await app.next(30);
    const scene = { x: 300, y: 300, width: 500, height: 400 };
    const paused = await app.screenshot(scene);
    await app.next(8);
    assert(paused.equals(await app.screenshot(scene)), 'a cena pausada não ficou parada');
    await app.setPanel('⌖ recentralizar câmera');
    await app.next(8);
    assert(paused.equals(await app.screenshot(scene)), 'recentralizar câmera deslocou a vista pausada');
    await app.key('keyDown', 'Escape');
    await app.waitFor(hidden, 5000);
    return app;
  },
  'relógios: τ = t/γ no laboratório e zerar': async () => {
    const app = await openApp('modo=lab&beta=0.8');
    await app.waitFor(`parseFloat(${text('hud-labtime')}) > 3`);
    const [o, l] = await app.evaluate(`[parseFloat(${text('hud-obstime')}), parseFloat(${text('hud-labtime')})]`);
    assert(Math.abs(o - 0.6 * l) < 0.11, `τ=${o} t=${l}`);
    return app;
  },
  'painel: velocidade, efeitos, espectro, qualidade e modo': async () => {
    const app = await openApp('lang=en&modo=lab&beta=0.5');
    await app.setPanel('preset: γ = 2');
    await app.next();
    assert((await app.evaluate(text('hud-gamma'))) === '2.000', 'atalho γ = 2');
    for (const label of ['Lorentz contraction', 'light delay (what you see)', 'Doppler (color)', 'beaming (headlight)', 'synchronization pulse']) {
      const a = await app.screenshot();
      await app.setPanel(label);
      await app.next();
      assert(!a.equals(await app.screenshot()), `${label} sem efeito`);
      await app.setPanel(label);
    }
    await app.setPanel('spectrum', 1);
    await app.setPanel('mode', 1);
    await app.next();
    await app.setPanel('mode', 0);
    await app.next();
    return app;
  },
  'idioma: alternar reconstrói o painel sem duplicar': async () => {
    const app = await openApp('modo=lab');
    for (const [i, lang] of [[1, 'en'], [0, 'pt-BR'], [1, 'en']]) {
      await app.setPanel('idioma / language', i);
      await app.next(6);
      assert((await app.evaluate('document.documentElement.lang')) === lang, 'atributo lang');
      assert((await app.evaluate(`document.querySelectorAll('.lil-root').length`)) === 1, 'painéis');
    }
    return app;
  },
  'celular: o painel começa recolhido e abre com um toque': async () => {
    const app = await openApp('modo=olho&beta=0.7&eixo=x', { width: 390, height: 844 });
    const height = `document.querySelector('.lil-root').getBoundingClientRect().height`;
    assert((await app.evaluate(height)) < 60, 'painel aberto');
    await app.evaluate(`document.querySelector('.lil-root > .lil-title').click()`);
    await app.waitFor(`${height} > 200`, 5000);
    return app;
  },
  'janela: redimensionar mantém o canvas do tamanho da tela': async () => {
    const app = await openApp('modo=lab');
    await app.send('Emulation.setDeviceMetricsOverride', { width: 500, height: 800, deviceScaleFactor: 2, mobile: false });
    await app.next(8);
    const s = await app.evaluate(`(() => { const c = document.getElementById('scene'); return [c.width, c.height, c.clientWidth, c.clientHeight]; })()`);
    assert(s[2] === 500 && s[3] === 800, `tamanho ${s}`);
    assert(s[0] === 1000 && s[1] === 1600, `resolução ${s}`);
    return app;
  },
};

/** Congela os relógios e compara cada marca da régua com a fase prevista em t = β·x ou t = −|x|. */
for (const [b, seen] of [[0, 0], [0, 1], [0.6, 0], [0.6, 1]]) {
  tests[`pulso: fase das marcas da régua, β=${b} ${seen ? 'visto' : 'medido'}`] = async () => {
    const size = { width: 1000, height: 625 };
    const app = await openApp(`modo=lab&beta=${b}&vista=${seen}&pulso=1&doppler=0&holofote=0&painel=0`, size);
    const cam = new PerspectiveCamera(60, size.width / size.height, 0.1, 12000);
    cam.position.set(38, 26, 52);
    cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld();
    const beta = new Vector3(b, 0, 0);
    let checked = 0;
    for (let k = 0; k < 8 && checked < 14; k++) {
      await app.setPanel('relógios correndo');
      await app.next();
      const time = parseFloat(await app.evaluate(text('hud-labtime')));
      const marks = [];
      for (let x = -30; x <= 30; x += 10) {
        const rest = new Vector3(x, 6.85, 0);
        const t = seen ? -rest.length() : b * x;
        const phase = (((time * 12 + t) / 24) % 1 + 1) % 1;
        const margin = Math.min(...[0, 0.5, 1].map((e) => Math.abs(phase - e)));
        const p = (seen ? apparentPosition : measuredPosition)(rest, beta).project(cam);
        const at = [Math.round(((p.x + 1) / 2) * size.width), Math.round(((1 - p.y) / 2) * size.height)];
        const inside = at[0] > 0 && at[0] < size.width && at[1] > 0 && at[1] < size.height;
        if (margin > 0.06 && inside) marks.push({ x, on: phase < 0.5, at });
      }
      const read = await app.pixels(marks.map((m) => m.at));
      marks.forEach((m, i) => {
        assert(read[i][0] > 1.2 * read[i][2], `marca ${m.x} encoberta (${read[i]})`);
        assert(read[i][0] > 160 === m.on, `marca ${m.x}: esperado ${m.on ? 'claro' : 'escuro'}, lido ${read[i]}`);
        checked++;
      });
      await app.setPanel('relógios correndo');
      await app.next(10);
    }
    assert(checked >= 14, `só ${checked} marcas conferidas`);
    return app;
  };
}

tests['primeira pessoa: distância percorrida = β·c·t em cada direção'] = async () => {
  const page = await nav.open('/tests/gpu/index.html');
  await page.waitFor('typeof window.run === "function"');
  const moved = await page.evaluate(`(async () => {
    const { FirstPersonController } = await import('/src/engine/FirstPersonController.ts');
    const cam = { quaternion: { setFromEuler() {} }, position: { copy() {} } };
    return [['KeyW'], ['KeyD'], ['KeyW', 'KeyD'], ['Space'], ['KeyW', 'KeyS']].map((keys) => {
      const c = new FirstPersonController(cam, document.body);
      c.walkBeta = 0.6; c.locked = true; keys.forEach((k) => c.keys.add(k));
      const p = c.position.clone();
      for (let i = 0; i < 10; i++) c.update(0.05, 12);
      return c.position.clone().sub(p).toArray();
    });
  })()`);
  const d = 0.6 * 12 * 0.5;
  const q = d / Math.SQRT2;
  const expected = [[d, 0, 0], [0, 0, d], [q, 0, q], [0, d, 0], [0, 0, 0]];
  moved.forEach((v, i) => v.forEach((n, j) => assert(Math.abs(n - expected[i][j]) < 1e-9, `caso ${i}: ${v}`)));
  return page;
};

for (const q of ['beta=abc&eixo=w&modo=nada&espectro=x&giro=&exposicao=1e999', 'beta=-3', 'beta=5&modo=olho&inclinacao=999', 'modo=__proto__', 'lang=%3Cscript%3E', 'beta=NaN&beta=0.3']) {
  tests[`link inválido não quebra: ${q}`] = async () => {
    const app = await openApp(q);
    const beta = Number(await app.evaluate(text('hud-beta')));
    assert(beta >= 0 && beta < 1, `β=${beta}`);
    return app;
  };
}
for (const mode of ['lab', 'olho']) {
  for (const axis of ['x', 'y', 'z']) {
    tests[`extremo: ${mode}, β = 0,9999 em ${axis}`] = async () => {
      const app = await openApp(`modo=${mode}&beta=0.9999&eixo=${axis}&vista=1&exposicao=-8`);
      assert((await app.evaluate(text('hud-gamma'))).startsWith('70.7'), 'γ');
      return app;
    };
  }
}
for (const b of [0, 0.5, 0.7, 0.9]) {
  for (const giro of [0, -90, 90, 180, -45]) {
    for (const seen of [1, 0]) {
      tests[`colunas na tela: β=${b} giro=${giro} ${seen ? 'visto' : 'medido'}`] = () => columnsOnScreen(b, giro, seen);
    }
  }
}

try {
  const only = process.argv[2];
  // PARTE=2/4 roda só a segunda de quatro partes, para dividir entre máquinas
  const [part, parts] = (process.env.PARTE ?? '1/1').split('/').map(Number);
  assert(part >= 1 && part <= parts, 'PARTE deve ser como 2/4');
  const list = Object.entries(tests)
    .filter(([n]) => !only || n.includes(only))
    .filter((_, i) => i % parts === part - 1);
  await mapLimit(list, Math.min(10, Math.ceil(availableParallelism() / 2)), async ([name, fn]) => {
    const start = Date.now();
    try {
      const app = await fn();
      if (app?.errors) {
        assert(!app.errors.length, app.errors.join(' | '));
        await app.close();
      }
      results.push([true, name]);
    } catch (e) {
      results.push([false, name, e.message.split('\n')[0]]);
    }
    if (process.env.TEMPOS) console.log(`${((Date.now() - start) / 1000).toFixed(1)} s  ${name}`);
  });
} finally {
  await nav.close();
}
for (const [ok, name, why] of results) if (!ok) console.log(`FALHOU ${name}: ${why}`);
const failed = results.filter(([ok]) => !ok).length;
console.log(`${results.length - failed} passaram, ${failed} falharam`);
process.exit(failed ? 1 : 0);
