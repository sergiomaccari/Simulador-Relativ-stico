uniform vec3 uBeta;
uniform vec3 uBaseColor;
uniform float uContraction;
uniform float uAberration;
uniform float uDoppler;
uniform float uBeaming;
uniform float uExposure;
uniform float uOpacity;
uniform float uPulse;
uniform float uPulsePhase;
uniform float uPulseLength;

uniform sampler2D uDopplerLut;
uniform float uLutSize;
uniform float uLogShiftMin;
uniform float uLogShiftMax;

varying vec3 vRest;
varying float vLight;

vec3 lutRow(float u0, float u1, float f, float row) {
  float v = (row + 0.5) / 3.0;
  return mix(texture2D(uDopplerLut, vec2(u0, v)).rgb,
             texture2D(uDopplerLut, vec2(u1, v)).rgb, f);
}

vec3 shiftColor(vec3 base, float shift) {
  float t = clamp((log(shift) - uLogShiftMin) / (uLogShiftMax - uLogShiftMin), 0.0, 1.0);
  float x = t * (uLutSize - 1.0);
  float i0 = floor(x);
  float u0 = (i0 + 0.5) / uLutSize;
  float u1 = (min(i0 + 1.0, uLutSize - 1.0) + 0.5) / uLutSize;
  float f = x - i0;
  return vec3(dot(lutRow(u0, u1, f, 0.0), base),
              dot(lutRow(u0, u1, f, 1.0), base),
              dot(lutRow(u0, u1, f, 2.0), base));
}

vec3 fitToGamut(vec3 c) {
  c -= min(0.0, min(c.r, min(c.g, c.b)));
  return c / max(1.0, max(c.r, max(c.g, c.b)));
}

vec3 encodeSrgb(vec3 c) {
  return mix(12.92 * c, 1.055 * pow(max(c, 1e-6), vec3(1.0 / 2.4)) - 0.055,
             step(0.0031308, c));
}

void main() {
  float D = dopplerFactor(vRest, uBeta);
  vec3 color = (uDoppler > 0.5) ? shiftColor(uBaseColor, 1.0 / D) : uBaseColor;
  if (uBeaming > 0.5) color *= D * D * D * D;

  if (uPulse > 0.5) {
    float tEmit = (uAberration > 0.5) ? -length(vRest) : uContraction * dot(uBeta, vRest);
    float phase = fract(uPulsePhase + tEmit / uPulseLength);
    color *= (phase < 0.5) ? 1.0 : 0.15;
  }

  color = fitToGamut(color * vLight * uExposure);
  gl_FragColor = vec4(encodeSrgb(color), uOpacity);
}
