import {
  ShaderMaterial,
  Vector3,
  Color,
  DoubleSide,
  DataTexture,
  RGBAFormat,
  FloatType,
  NearestFilter,
  ClampToEdgeWrapping,
  type Side,
  type ColorRepresentation,
} from 'three';
import relativityChunk from '../shaders/relativity.glsl?raw';
import vertexMain from '../shaders/relativistic.vert.glsl?raw';
import fragmentMain from '../shaders/relativistic.frag.glsl?raw';
import {
  buildDopplerLutData,
  LUT_SIZE,
  LOG_SHIFT_MIN,
  LOG_SHIFT_MAX,
  type SpectrumKind,
} from '../core/spectrum';

const vertexShader = `${relativityChunk}\n${vertexMain}`;
const fragmentShader = `${relativityChunk}\n${fragmentMain}`;

/** Comprimento do pulso de sincronização, em unidades de espaço (c·período). */
export const PULSE_LENGTH = 24;

/**
 * Tabela de reconstrução espectral: LUT_SIZE × 3 texels float. Construída
 * na CPU no primeiro uso de cada espectro e compartilhada pelos materiais.
 */
function createDopplerLut(kind: SpectrumKind): DataTexture {
  const tex = new DataTexture(buildDopplerLutData(kind), LUT_SIZE, 3, RGBAFormat, FloatType);
  tex.minFilter = NearestFilter; // a interpolação é feita à mão, no shader
  tex.magFilter = NearestFilter;
  tex.wrapS = ClampToEdgeWrapping;
  tex.wrapT = ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/** Estado dos efeitos relativísticos, aplicado aos uniforms globais a cada frame. */
export interface RelEffects {
  beta: Vector3; // velocidade do observador / c (no laboratório)
  playerPos: Vector3; // posição do observador no laboratório (0 no modo laboratório)
  contraction: boolean; // contração de Lorentz
  aberration: boolean; // posição aparente (cone de luz)
  doppler: boolean; // desvio de cor
  beaming: boolean; // efeito holofote
  spectrum: SpectrumKind; // espectro de emissão
  exposure: number; // ganho linear antes do ajuste à tela
  pulse: boolean; // pulso de sincronização do laboratório
  labTime: number; // tempo do laboratório × c, em unidades de espaço
}

export interface RelMaterialOptions {
  color: ColorRepresentation;
  opacity?: number;
  wireframe?: boolean;
  side?: Side;
}

/**
 * Mantém os uniforms GLOBAIS (compartilhados por referência entre todos os
 * materiais) e fabrica materiais relativísticos.
 *
 * Atualizar um uniform global afeta todos os objetos de uma vez, sem estado
 * global escondido: a referência compartilhada é explícita.
 */
export class RelativisticWorld {
  /** Uniforms partilhados por TODOS os materiais (mesma referência de objeto). */
  readonly globals = {
    uBeta: { value: new Vector3() },
    uPlayerPos: { value: new Vector3() },
    uContraction: { value: 1 },
    uAberration: { value: 0 },
    uDoppler: { value: 1 },
    uBeaming: { value: 1 },
    uExposure: { value: 1 },
    uPulse: { value: 0 },
    uPulsePhase: { value: 0 },
    uPulseLength: { value: PULSE_LENGTH },
    uDopplerLut: { value: createDopplerLut('sol') },
    uLutSize: { value: LUT_SIZE },
    uLogShiftMin: { value: LOG_SHIFT_MIN },
    uLogShiftMax: { value: LOG_SHIFT_MAX },
  };

  private readonly luts = new Map<SpectrumKind, DataTexture>([
    ['sol', this.globals.uDopplerLut.value],
  ]);

  private materials: ShaderMaterial[] = [];

  createMaterial(opts: RelMaterialOptions): ShaderMaterial {
    const opacity = opts.opacity ?? 1;
    const material = new ShaderMaterial({
      uniforms: {
        // mesma referência ⇒ um update atinge todos os materiais
        ...this.globals,
        uShaded: { value: opts.wireframe ? 0 : 1 },
        uBaseColor: { value: new Color(opts.color) },
        uOpacity: { value: opacity },
      },
      vertexShader,
      fragmentShader,
      transparent: opacity < 1,
      wireframe: opts.wireframe ?? false,
      side: opts.side ?? DoubleSide,
    });
    this.materials.push(material);
    return material;
  }

  /** Aplica o estado atual aos uniforms globais (1×/frame). */
  update(e: RelEffects): void {
    this.globals.uBeta.value.copy(e.beta);
    this.globals.uPlayerPos.value.copy(e.playerPos);
    this.globals.uContraction.value = e.contraction ? 1 : 0;
    this.globals.uAberration.value = e.aberration ? 1 : 0;
    this.globals.uDoppler.value = e.doppler ? 1 : 0;
    this.globals.uBeaming.value = e.beaming ? 1 : 0;
    this.globals.uExposure.value = e.exposure;
    this.globals.uPulse.value = e.pulse ? 1 : 0;
    this.globals.uPulsePhase.value = (e.labTime / PULSE_LENGTH) % 1;
    this.globals.uDopplerLut.value = this.lut(e.spectrum);
  }

  private lut(kind: SpectrumKind): DataTexture {
    let tex = this.luts.get(kind);
    if (!tex) {
      tex = createDopplerLut(kind);
      this.luts.set(kind, tex);
    }
    return tex;
  }

  dispose(): void {
    for (const m of this.materials) m.dispose();
    this.materials.length = 0;
    this.luts.forEach((tex) => tex.dispose());
  }
}
