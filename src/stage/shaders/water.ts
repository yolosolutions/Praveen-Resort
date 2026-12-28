import { COMMON } from './common'

export const WATER = COMMON + /* glsl */ `
uniform sampler2D uPhoto, uMask, uText;
uniform vec4 uView;
uniform float uHorizon, uEdge, uLens, uOver, uDepth, uWarm, uHasText, uTextShift;
uniform vec3 uCoping; // top of the stone lip, and the clean run it is borrowed from
uniform vec2 uPorch;
uniform vec3 uRipple[6]; // x, y in screen units, age in seconds

/** The house and sky above the pool's far edge. */
vec3 shore(vec2 s){
  vec2 p = uView.xy + s * uView.zw;
  vec2 q = p;
  // One continuous stone lip along the water, borrowed from the coping in the photograph.
  float lip = smoothstep(uCoping.x, uCoping.x + .0015, p.y);
  if (lip > .5) { float u = abs(fract(p.x * 2.1) * 2. - 1.); q.x = mix(uCoping.y, uCoping.z, u); }
  q = clamp(q, .002, .998);
  vec3 m = textureLod(uMask, q, 0.).rgb;
  if (p.y < .004) m = vec3(1., 0., 0.);
  vec3 ph = textureLod(uPhoto, q, 0.).rgb;
  float cloud = smoothstep(.03, .30, ph.r) * m.r * smoothstep(0., .2, p.y);
  float lum = dot(ph, vec3(.2126, .7152, .0722));
  vec3 col = mix(vec3(lum), ph, .72) * ambient() * vec3(.26, .252, .30);          // the sun is behind the house, so its front is in shade
  float d = length((p - uSun) * vec2(1.5, 1.));
  col += sunCol() * (lum * .85 * exp(-d * 3.2) + .16 * exp(-d * 5.));
  col += m.g * vec3(1., .50, .15) * (.05 + .42 * smoothstep(.38, .58, uT)) * (.35 + lum * 2.2);
  col *= mix(1., .40, smoothstep(uPorch.x, uPorch.y, p.y)); // the porch is the darkest part, and the words stand in front of it
  col *= 1. - .55 * lip * step(.5, 1. - m.r);      // the lip sits in the same shade, so the headline's feet stay clear
  return mix(col, sky(p, uHorizon, cloud), m.r);
}

float swell(vec2 p){ return fbm(p + vec2(uTime * .10, uTime * .34)) + .5 * noise(p * 2.7 - vec2(uTime * .22, -uTime * .51)); }

/** Looking across the surface. */
vec3 surface(vec2 s){
  float d = clamp((s.y - uEdge) / (1. - uEdge), 0., 1.);
  float z = 1. / (d + .095);
  vec2 w = vec2((s.x - .5) * uAspect * z * 1.5, z * 2.1);
  const float e = .06;
  float h0 = swell(w);
  vec2 n = vec2(swell(w + vec2(e, 0.)) - h0, swell(w + vec2(0., e)) - h0) / e;
  for (int i = 0; i < 6; i++) {
    float age = uRipple[i].z;
    if (age > 3.) continue;
    vec2 dv = (s - uRipple[i].xy) * vec2(uAspect, 2.6 / (d + .35));
    float r = length(dv), front = r - age * .16;
    n += normalize(dv + 1e-4) * sin(front * 85.) * exp(-front * front * 420.) * (1. - age / 3.) * 1.5;
  }
  float amp = .012 + .085 * d;
  vec2 r = vec2(s.x + n.x * amp * .38, uEdge - (s.y - uEdge) * .92 - (n.y * .5 + .1) * amp);
  r.y = min(r.y, uEdge - .004);
  vec3 refl = shore(r);
  float face = clamp(.10 + d * .80 - n.y * .22, 0., 1.);
  vec3 body = mix(vec3(.012,.075,.080), vec3(.030,.170,.165), d) * (ambient() * .55 + .25);
  vec3 col = mix(refl * .93, body + refl * .20, face * .78);
  if (uHasText > .01) {
    vec2 t = vec2(s.x + n.x * amp * .30, uEdge - (s.y - uEdge) * .96 - n.y * amp * .20 + uTextShift);
    float a = textureLod(uText, vec2(t.x, 1. - t.y), 0.).a;
    col = mix(col, vec3(1.25, 1.12, .92), a * .72 * uHasText * smoothstep(.02, .10, d) * (1. - smoothstep(.0, .85, d)));
  }
  float sx = (uSun.x - uView.x) / uView.z;
  float lane = exp(-pow((s.x - sx + n.x * .02) / (.028 + d * .17), 2.));
  float spark = smoothstep(.10, .85, n.y * .62 + .42 + noise(w * 5. + uTime) * .34);
  col += sunCol() * lane * spark * (1.7 - d * .7);
  return col * mix(1., .22, smoothstep(.42, .97, d));
}

float web(vec2 p){
  vec2 q = p + vec2(noise(p * 1.3 + uTime * .22), noise(p * 1.3 - uTime * .19 + 40.)) * 1.7;
  float a = 1. - abs(noise(q * 1.7) * 2. - 1.), b = 1. - abs(noise(q * 2.3 + 11.) * 2. - 1.);
  return pow(a, 7.) + pow(b, 9.) * .7;
}

/** Under it. The only cool passage in the film. */
vec3 below(vec2 s, float lens){
  float sx = (uSun.x - uView.x) / uView.z;
  float dep = clamp(s.y - max(lens, -.12), 0., 1.2);
  vec3 cool = mix(vec3(.045,.27,.28), vec3(.002,.030,.042), pow(clamp(s.y * 1.05, 0., 1.), .72));
  vec3 warm = mix(vec3(1.0,.215,.018), vec3(.055,.014,.010), pow(clamp(s.y * 1.12, 0., 1.), .58));
  vec3 col = mix(cool, warm, uWarm);
  vec3 lc = mix(vec3(1.,.86,.52), vec3(1.,.42,.10), uWarm);
  vec2 q = vec2((s.x - sx) * uAspect, s.y + .42);
  float a = atan(q.x, q.y);
  float ray = noise(vec2(a * 11. + uTime * .16, uTime * .12)) * noise(vec2(a * 23. - uTime * .11, 4.));
  col += lc * smoothstep(.16, .72, ray) * exp(-s.y * 1.9) * exp(-abs(q.x) * .75) * .92;
  col += lc * .42 * exp(-length(q * vec2(.8, 1.) - vec2(0., .42)) * 4.4);
  // The surface seen from beneath.
  float c = .30 - s.y;
  if (c > 0.) { float z = 1. / (c + .05); col += lc * web(vec2((s.x - .5) * uAspect * z * .55, z * .8 + uTime * .1)) * smoothstep(0., .16, c) * smoothstep(.34, .12, c) * .8; }
  // Light on the pool floor.
  float f = s.y - .70;
  if (f > 0.) { float z = 1. / (f + .09); vec2 fp = vec2((s.x - .5) * uAspect * z * .62, z * .9);
    col += mix(vec3(.20,.62,.56), vec3(.80,.30,.07), uWarm) * (web(fp) * .52 + .07) * smoothstep(0., .16, f) * (.4 + .6 * exp(-abs(s.x - sx) * 1.6)); }
  return col * (1. - .28 * dep) * mix(.05, 1., smoothstep(.02, .28, s.y));
}

void main(){
  vec2 s = vec2(vUv.x, 1. - vUv.y);
  float wob = (noise(vec2(s.x * 3.2 + uTime * .5, uTime * .45)) - .5) * .075 + (noise(vec2(s.x * 11. - uTime * .8, uTime)) - .5) * .014;
  float lens = uLens + wob;
  float k = s.y - lens, px = 1.6 / 900.;
  float under = smoothstep(-px, px, k);
  vec3 col = vec3(0.); float al = uOver;
  if (under < 1. && uOver > 0.) {
    vec2 b = s; b.y += exp(-abs(k) * 60.) * .03;          // the lens bends as the water climbs it
    col = b.y < uEdge ? shore(b) : surface(b);
  }
  if (under > 0.) col = mix(col, below(s, lens), under);
  al = mix(uOver, 1., under);
  float rim = exp(-abs(k) * 210.);
  col += rim * mix(vec3(.55,.62,.50), vec3(1.,.42,.12), uWarm) * .5;
  col *= 1. - .35 * exp(-max(k, 0.) * 55.) * step(0., k);
  al = max(al, rim * .85);
  float vig = smoothstep(1.4, .3, length(s - vec2(.5)));
  gl_FragColor = vec4(film(col * mix(1., vig, .3), s), al);
  #include <colorspace_fragment>
}`
