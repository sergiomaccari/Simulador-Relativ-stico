import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const root = join(homedir(), '.cache', 'ms-playwright');
  if (existsSync(root)) {
    for (const d of readdirSync(root).filter((n) => n.startsWith('chromium_headless_shell'))) {
      const p = join(root, d, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
      if (existsSync(p)) return p;
    }
  }
  throw new Error('Defina CHROME com o caminho de um Chrome ou Chromium.');
}

/** Sobe o Vite e um navegador sem janela; devolve `open(caminho, opções)` e `close()`. */
export async function launch() {
  const vite = await createServer({
    server: { host: '127.0.0.1', port: 0 },
    logLevel: 'error',
  });
  await vite.listen();
  const base = `http://127.0.0.1:${vite.httpServer.address().port}`;
  const profile = mkdtempSync(join(tmpdir(), 'simulador-'));
  const proc = spawn(findChrome(), [
    '--headless',
    '--no-sandbox',
    '--hide-scrollbars',
    '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
    '--disable-background-timer-throttling',
    '--enable-unsafe-swiftshader',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    'about:blank',
  ]);
  const killOnExit = () => proc.kill();
  process.once('exit', killOnExit);
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => process.exit(1));
  const wsUrl = await new Promise((resolve, reject) => {
    let log = '';
    proc.stderr.on('data', (d) => {
      log += d;
      const m = log.match(/DevTools listening on (ws:\S+)/);
      if (m) resolve(m[1]);
    });
    proc.on('exit', () => reject(new Error(log)));
  });
  const http = `http://${new URL(wsUrl).host}`;

  async function open(path, { width = 1200, height = 750 } = {}) {
    const target = await (await fetch(`${http}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r, { once: true }));
    let id = 0;
    const pending = new Map();
    const errors = [];
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id) {
        const { resolve, reject } = pending.get(m.id);
        pending.delete(m.id);
        if (m.error) reject(new Error(m.error.message));
        else resolve(m.result);
      } else if (m.method === 'Runtime.exceptionThrown') {
        errors.push(m.params.exceptionDetails.exception?.description);
      } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
      }
    });
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        pending.set(++id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    await send('Runtime.enable');
    await send('Page.enable');
    // Sem isto, o Chrome completo congela as abas que não estão na frente.
    await send('Emulation.setFocusEmulationEnabled', { enabled: true });
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send('Page.navigate', { url: base + path });
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description);
      return r.result.value;
    };
    const waitFor = async (expression, timeout = 20000) => {
      const end = Date.now() + timeout;
      for (;;) {
        try {
          if (await evaluate(expression)) return;
        } catch {
          /* página ainda carregando */
        }
        if (Date.now() > end) {
          const reason = `tempo esgotado: ${expression}\n${errors.join('\n')}`;
          await close();
          throw new Error(reason);
        }
        await new Promise((r) => setTimeout(r, 100));
      }
    };
    const screenshot = async (clip) => {
      const options = { format: 'png', ...(clip && { clip: { ...clip, scale: 1 } }) };
      return Buffer.from((await send('Page.captureScreenshot', options)).data, 'base64');
    };
    const close = async () => {
      ws.close();
      await fetch(`${http}/json/close/${target.id}`);
    };
    return { send, evaluate, waitFor, screenshot, close, errors };
  }

  async function close() {
    process.off('exit', killOnExit);
    proc.removeAllListeners('exit');
    const gone = new Promise((r) => proc.once('exit', r));
    proc.kill();
    await gone;
    await vite.close();
    rmSync(profile, { recursive: true, force: true });
  }

  return { open, close };
}

/** Executa `fn` sobre os itens com no máximo `limit` em paralelo, mantendo a ordem. */
export async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        results[i] = await fn(items[i]);
      }
    }),
  );
  return results;
}
