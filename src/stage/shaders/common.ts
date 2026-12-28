/** Shared light model. Every scene asks the same functions what the light is doing at time t. */
export const VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`

export const COMMON = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime, uT, uAspect, uGlare;
uniform vec2 uSun; // photo units

float hash(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float a = .5, r = 0.; for(int i=0;i<3;i++){ r += a*noise(p); p = p*2.03 + 17.1; a *= .5; } return r; }
vec3 s3(float r, float g, float b){ return pow(vec3(r,g,b)/255., vec3(2.2)); }

/* afternoon, golden, sunset, dusk, night */
vec3 ramp(vec3 a, vec3 b, vec3 c, vec3 d, vec3 e){
  vec3 r = mix(a, b, smoothstep(0., .34, uT));
  r = mix(r, c, smoothstep(.34, .64, uT));
  r = mix(r, d, smoothstep(.64, .80, uT));
  return mix(r, e, smoothstep(.80, 1., uT));
}
vec3 skyTop(){ return ramp(s3(138.,182.,204.), s3(146.,152.,170.), s3(92.,66.,82.), s3(24.,22.,30.), s3(9.,11.,11.)); }
vec3 skyMid(){ return ramp(s3(236.,226.,204.), s3(252.,196.,138.), s3(226.,112.,62.), s3(66.,38.,36.), s3(15.,15.,16.)); }
vec3 skyLow(){ return ramp(s3(255.,228.,172.), s3(255.,170.,58.), s3(250.,126.,32.), s3(112.,62.,34.), s3(30.,24.,20.)); }
vec3 sunCol(){ return ramp(vec3(1.,.80,.46), vec3(1.,.66,.26), vec3(1.,.42,.10), vec3(.45,.15,.04), vec3(0.)); }
/** What unlit surfaces receive. */
vec3 ambient(){ return ramp(vec3(2.05,1.62,1.16), vec3(1.55,1.02,.60), vec3(.74,.42,.27), vec3(.20,.155,.15), vec3(.060,.060,.062)); }

vec3 sky(vec2 p, float horizon, float cloud){
  float up = clamp((horizon - p.y) / .62, 0., 1.);
  vec3 c = mix(mix(skyLow(), skyMid(), smoothstep(0., .42, up)), skyTop(), smoothstep(.22, 1.02, up));
  float d = length((p - uSun) * vec2(1.5, 1.));
  vec3 sc = sunCol();
  c += cloud * (sc * (.18 + .55 * exp(-d * 2.4)) + skyLow() * .12);
  c += sc * (.42 * exp(-d * 4.5) + .8 * exp(-d * 15.));
  float disc = smoothstep(.0445, .0425, d);
  float setting = smoothstep(.95, .70, uT);
  return mix(c, mix(vec3(2.4,.50,.02), vec3(2.6,.70,.035), smoothstep(.62,.05,uT)), disc * setting);
}
vec3 film(vec3 c, vec2 s){
  // The frame's edges fall off a little, which is also where the small type sits.
  c *= 1. - .70 * smoothstep(.83, .95, s.y) * (1. - uGlare);
  c *= 1. - .68 * smoothstep(.18, .03, s.y) * smoothstep(.5, .64, uT);
  c = c * (1. + uGlare * vec3(4.6, 2.6, 2.1)) + vec3(2.5,1.55,.62) * uGlare * uGlare * 1.5; // highlights burn out first, like an eye caught by a reflection
  c = 1. - exp(-c * 1.32);
  float g = hash(s * 917. + fract(uTime) * 61.) - .5;
  return max(c + g * .02 * (.25 + sqrt(c)), 0.);
}`
