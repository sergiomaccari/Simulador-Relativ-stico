vec3 measuredPosition(vec3 x, vec3 beta) {
  float b2 = dot(beta, beta);
  if (b2 < 1e-10) return x;
  float invGamma = sqrt(max(1.0 - b2, 1e-10));
  return x + (invGamma - 1.0) * (dot(beta, x) / b2) * beta;
}

vec3 apparentPosition(vec3 x, vec3 beta) {
  float b2 = dot(beta, beta);
  if (b2 < 1e-10) return x;
  float g = 1.0 / sqrt(max(1.0 - b2, 1e-10));
  return x + ((g - 1.0) * dot(beta, x) / b2 + g * length(x)) * beta;
}

vec3 delayedPosition(vec3 x, vec3 beta) {
  float b2 = dot(beta, beta);
  if (b2 < 1e-10) return x;
  float bx = dot(beta, x);
  float x2 = dot(x, x);
  float s = sqrt(bx * bx + (1.0 - b2) * x2);
  float delay = (bx > 0.0) ? (bx + s) / max(1.0 - b2, 1e-10) : x2 / max(s - bx, 1e-10);
  return x + beta * delay;
}

float dopplerFactor(vec3 x, vec3 beta) {
  float g = 1.0 / sqrt(max(1.0 - dot(beta, beta), 1e-10));
  float len = length(x);
  float mu = (len > 1e-6) ? dot(beta, x) / len : 0.0;
  return g * (1.0 + mu);
}
