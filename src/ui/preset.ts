import type { Simulator, SimMode } from '../engine/Simulator';
import { BETA_MAX } from '../core/minkowski';
import { setLang } from './i18n';

const MODES: Record<string, SimMode> = { lab: 'lab', olho: 'eye', pessoa: 'firstPerson' };

/**
 * Monta uma cena a partir da URL, para que um roteiro de aula possa apontar para
 * ela por um link. Exemplo: ?modo=olho&beta=0.7&eixo=x&giro=90&vista=1&doppler=0
 *
 *   modo=lab|olho|pessoa   beta=0..0.9999   eixo=x|y|z (fixa β no eixo)
 *   giro, inclinacao       direção do olhar no modo olho, em graus
 *   contracao, vista, doppler, holofote, pulso   0 ou 1
 *   espectro=sol|led       exposicao=n (ganho 2ⁿ)
 *   lang=pt|en             painel=0 esconde a interface; medidor=0, só o painel de leitura
 */
export function applyUrlPreset(sim: Simulator, search = window.location.search): void {
  const q = new URLSearchParams(search);
  const s = sim.state;

  const lang = q.get('lang');
  if (lang === 'pt' || lang === 'en') setLang(lang);

  const mode = MODES[q.get('modo') ?? ''];
  if (mode) sim.setMode(mode);

  const num = (key: string, lo: number, hi: number, set: (v: number) => void) => {
    const raw = q.get(key);
    const v = raw === null || raw === '' ? NaN : Number(raw);
    if (Number.isFinite(v)) set(Math.min(hi, Math.max(lo, v)));
  };
  const flag = (key: string, set: (v: boolean) => void) => {
    const raw = q.get(key);
    if (raw === '0' || raw === '1') set(raw === '1');
  };

  num('beta', 0, BETA_MAX, (v) => {
    s.betaMag = v;
    sim.fp.walkBeta = Math.min(v, 0.99);
  });
  num('exposicao', -8, 4, (v) => (s.exposureStops = v));

  const axis = q.get('eixo');
  if (axis === 'x' || axis === 'y' || axis === 'z') {
    s.betaAxis = axis;
    s.betaFollowsLook = false;
  }

  let yaw = 0;
  let pitch = 0;
  num('giro', -360, 360, (v) => (yaw = (v * Math.PI) / 180));
  num('inclinacao', -88, 88, (v) => (pitch = (v * Math.PI) / 180));
  if (mode === 'eye') sim.setEyeLook(yaw, pitch);

  flag('contracao', (v) => (s.contraction = v));
  flag('vista', (v) => (s.aberration = v));
  flag('doppler', (v) => (s.doppler = v));
  flag('holofote', (v) => (s.beaming = v));
  flag('pulso', (v) => (s.pulse = v));

  const spectrum = q.get('espectro');
  if (spectrum === 'sol' || spectrum === 'led') s.spectrum = spectrum;

  if (q.get('medidor') === '0') document.body.classList.add('sem-medidor');
  if (q.get('painel') === '0') document.body.classList.add('sem-interface');
}
