import { Vector3 } from 'three';

/**
 * Núcleo de Relatividade Especial.
 *
 * Toda a "física" do laboratório nasce aqui. As mesmas fórmulas estão
 * replicadas em GLSL (em `shaders/relativity.glsl`), porque a
 * GPU precisa recalculá-las a cada quadro; aqui no lado da CPU elas servem para
 * o HUD (γ, contração, dilatação do tempo) e para validar a matemática.
 *
 * Convenção: trabalhamos sempre com a velocidade adimensional
 *      β = v / c        (vetor),     |β| ∈ [0, 1)
 * Assim a geometria não depende de `c`; o valor de `c` só importa para os
 * relógios em tempo real (ver `Simulator`).
 */

/** Maior |β| permitido; evita γ → ∞ e divisões por zero. */
export const BETA_MAX = 0.9999;

/** Fator de Lorentz γ = 1 / sqrt(1 − β²) a partir do módulo de β. */
export function gamma(beta: number): number {
  const b = Math.min(Math.abs(beta), BETA_MAX);
  return 1 / Math.sqrt(1 - b * b);
}

/** Fator de Lorentz a partir do vetor β. */
export function gammaVec(betaVec: Vector3): number {
  return gamma(betaVec.length());
}

/**
 * Fator de contração de Lorentz: L / L₀ = 1 / γ = sqrt(1 − β²).
 * (Comprimentos na direção do movimento encolhem por este fator.)
 */
export function contraction(beta: number): number {
  const b = Math.min(Math.abs(beta), BETA_MAX);
  return Math.sqrt(1 - b * b);
}

/**
 * Posição MEDIDA: onde o ponto está no instante t' = 0 do observador, que passa
 * pela origem com velocidade β. `x` é a posição de repouso no laboratório.
 * Só a componente paralela a β muda: x∥ → x∥/γ.
 */
export function measuredPosition(x: Vector3, beta: Vector3): Vector3 {
  const b2 = beta.lengthSq();
  if (b2 < 1e-20) return x.clone();
  const k = ((1 / gammaVec(beta) - 1) * beta.dot(x)) / b2;
  return x.clone().addScaledVector(beta, k);
}

/**
 * Posição VISTA: a luz que chega agora saiu do ponto em t = −|x| (c = 1) no
 * laboratório; o boost desse evento dá r = x + [(γ−1)(β·x)/β² + γ|x|] β.
 */
export function apparentPosition(x: Vector3, beta: Vector3): Vector3 {
  const b2 = beta.lengthSq();
  if (b2 < 1e-20) return x.clone();
  const g = gammaVec(beta);
  return x.clone().addScaledVector(beta, ((g - 1) * beta.dot(x)) / b2 + g * x.length());
}

/**
 * Fator Doppler D = f_obs/f_emit = γ (1 + β·x̂) de um ponto em repouso no
 * laboratório, com x̂ a direção em que ele está no laboratório. Equivale a
 * 1/[γ(1 − β·n̂)], com n̂ a direção APARENTE. Não depende de como se desenha.
 */
export function dopplerFactor(x: Vector3, beta: Vector3): number {
  const len = x.length();
  return gammaVec(beta) * (1 + (len > 0 ? beta.dot(x) / len : 0));
}

/** Energia cinética relativística em unidades de m c²: (γ − 1). */
export function kineticEnergyOverMc2(beta: number): number {
  return gamma(beta) - 1;
}
