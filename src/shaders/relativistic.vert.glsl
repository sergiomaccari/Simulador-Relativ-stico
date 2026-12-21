uniform vec3 uBeta;
uniform vec3 uPlayerPos;
uniform float uContraction;
uniform float uAberration;
uniform float uShaded;

varying vec3 vRest;
varying float vLight;

const vec3 LIGHT_DIR = vec3(0.302, 0.905, 0.302);

void main() {
  vec3 x = (modelMatrix * vec4(position, 1.0)).xyz - uPlayerPos;

  vec3 r;
  if (uAberration > 0.5) {
    r = (uContraction > 0.5) ? apparentPosition(x, uBeta) : delayedPosition(x, uBeta);
  } else {
    r = (uContraction > 0.5) ? measuredPosition(x, uBeta) : x;
  }

  vRest = x;
  vec3 n = normalize(mat3(modelMatrix) * normal);
  vLight = mix(1.0, 0.65 + 0.35 * dot(n, LIGHT_DIR), uShaded);

  gl_Position = projectionMatrix * viewMatrix * vec4(r + uPlayerPos, 1.0);
}
