import chunk from '../../src/shaders/relativity.glsl?raw';

/** Executa as funções reais do shader na GPU e devolve floats de 32 bits. */
export function run(x: number[], beta: number[], expr: string): number[] {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2');
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) throw new Error('sem framebuffer float');
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)!);
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(
    p,
    compile(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(0,0,0,1);gl_PointSize=1.0;}'),
  );
  gl.attachShader(
    p,
    compile(
      gl.FRAGMENT_SHADER,
      `#version 300 es\nprecision highp float;\nuniform vec3 x;uniform vec3 beta;out vec4 o;\n${chunk}\nvoid main(){o=${expr};}`,
    ),
  );
  gl.linkProgram(p);
  gl.useProgram(p);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, 1, 1);
  gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer());
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.viewport(0, 0, 1, 1);
  gl.uniform3fv(gl.getUniformLocation(p, 'x'), x);
  gl.uniform3fv(gl.getUniformLocation(p, 'beta'), beta);
  gl.drawArrays(gl.POINTS, 0, 1);
  const out = new Float32Array(4);
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, out);
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return Array.from(out);
}

/** Nome do renderizador, para registrar se a conta rodou em hardware ou em software. */
export function renderer(): string {
  const gl = document.createElement('canvas').getContext('webgl2')!;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
}

Object.assign(window, { run, renderer });
