import { COMMON } from './common'

/**
 * One photograph whose light can be changed.
 * mask.r = sky, mask.g = house and garden lamps, mask.b = pool light.
 */
export const LIVING_PHOTO = COMMON + /* glsl */ `
uniform sampler2D uPhoto, uMask, uFlame;
uniform vec4 uView;
uniform float uHorizon, uLamps, uPool, uFire, uLevel, uSpark, uBeat, uAlpha, uGlint, uShade, uHasFlame, uHush;
uniform vec2 uShift, uPit, uSeed;

vec3 flames(vec2 p, out float body){
  vec2 f = (p - vec2(.45, .5788)) / vec2(.1643, .2465);
  body = 0.;
  if (uHasFlame < .5 || uFire < .01 || f.x < 0. || f.x > 1. || f.y > 1.) return vec3(0.);
  float base = .82 - (f.x - .139) * .349;     // the pit runs diagonally through the photograph
  float h = base - f.y;
  float lift = smoothstep(.0, .42, h);
  float k = max(uLevel, .02);
  vec3 acc = vec3(0.);
  float ph = uTime * 1.15;
  for (int i = 0; i < 2; i++) {               // two moments of the same flame, dissolving into each other
    float n = float(i), cyc = ph + n * .5, seed = floor(cyc) * 7.3 + n * 31.;
    float w = 1. - abs(fract(cyc) * 2. - 1.);
    vec2 q = f;
    float up = noise(vec2(f.x * 5. + seed, h * 5. - uTime * 3.2));
    float side = noise(vec2(f.x * 7. - seed, h * 6. - uTime * 2.5 + 9.)) - .5;
    float hh = h / (k * mix(1., .72 + up * .62, lift));
    q.y = base - (h > 0. ? hh : h);
    q.x += side * .17 * lift + (noise(vec2(uTime * .7 + n, 3.)) - .5) * .05 * lift;
    if (q.y > 0. && q.y < 1. && q.x > 0. && q.x < 1.) acc += textureLod(uFlame, q, 0.).rgb * w;
  }
  body = smoothstep(.05, .5, acc.r);
  return acc * uFire;
}

void main(){
  vec2 s = vec2(vUv.x, 1. - vUv.y);
  vec2 p = uView.xy + s * uView.zw;
  // Depth from the pointer: ground moves most, house a little, sky not at all.
  float near = smoothstep(uHorizon - .05, 1., p.y);
  vec2 g = p - uShift * (.25 + near);
  vec3 m = textureLod(uMask, clamp(g, .002, .998), 0.).rgb;
  if (g.y < .004) m = vec3(1., 0., 0.);
  vec3 ph = textureLod(uPhoto, clamp(g, .002, .998), 0.).rgb;

  float cloud = smoothstep(.10, .62, ph.r) * m.r * smoothstep(.0, .22, g.y);
  vec3 air = sky(p, uHorizon, cloud);

  float lum = dot(ph, vec3(.2126, .7152, .0722));
  float day = smoothstep(.62, .1, uT);
  ph = mix(ph, vec3(lum) * vec3(.74,.76,.78), m.g * day * .72);   // rooms look dim from outside while the sun is up
  ph *= 1. - .8 * smoothstep(.02, .4, m.r) * smoothstep(.6, .9, uT); // no daylight left in the gaps between leaves
  ph *= 1. - uHush * m.g;
  vec3 neutral = mix(ph, ph * vec3(1.18, 1.0, .76), .85);
  vec3 col = neutral * ambient();
  vec3 sc = sunCol();
  float dSun = length((g - uSun) * vec2(1.5, 1.));
  float up = smoothstep(uHorizon + .10, uHorizon - .06, uSun.y);
  col += sc * lum * 1.5 * exp(-dSun * 2.1) * up;              // light wrapping round from the sun
  col += sc * .20 * exp(-dSun * 4.2) * up;                    // haze

  col = mix(col, col * vec3(.42, .40, .42), uShade * smoothstep(.62, .98, s.y + (.45 - s.x) * (uAspect < 1. ? 0. : .42))); // tree shade, where the words sit

  // Lamps: the photograph's own light, turned up as the day goes down.
  vec3 lamp = ph * vec3(1.55, 1.02, .52);
  col += lamp * m.g * uLamps;

  // Pool: reflects the sky by day, glows from within by night.
  vec3 pool = mix(vec3(lum), ph, .62) * vec3(.62, .92, .90);
  vec3 poolDay = pool * ambient() * mix(.55, .16, smoothstep(.3, .62, uT)) + mix(skyLow(), skyMid(), smoothstep(uHorizon, 1., g.y)) * lum * mix(.34, .62, smoothstep(.3, .7, uT));
  float rip = noise(vec2(g.x * 90., g.y * 260. - uTime * .7)) * noise(vec2(g.x * 47. + uTime * .4, g.y * 190.));
  float lane = exp(-pow((g.x - uSun.x) * 9., 2.));
  poolDay += sc * lane * smoothstep(.18, .55, rip) * 1.9 * up;
  vec3 poolNight = pool * uPool;
  col = mix(col, poolDay * smoothstep(1., .72, uT) + poolNight, m.b);
  col += m.b * vec3(1., .55, .14) * uGlint * smoothstep(.22, .5, rip) * exp(-pow((g.x - uSeed.x) * 16., 2.)) * exp(-pow((g.y - uSeed.y) * 15., 2.)) * 5.;

  col = mix(col, air, m.r);

  // Firelight falls off along the ground and flickers slowly. Never a hard flash.
  float flick = .90 + .10 * noise(vec2(uTime * 2.3, 1.)) + .07 * noise(vec2(uTime * 5.1, 7.));
  vec2 dv = (g - uPit) * vec2(1.5, 2.1);
  float r = length(dv);
  float fall = exp(-r * r * 5.5) * 1.15 + .30 * exp(-r * 2.5);
  col += ph * vec3(2.9, 1.26, .42) * fall * uFire * uLevel * flick * (1. - m.r) * (1. - m.b * .75);
  col += vec3(1., .42, .08) * exp(-r * 6.5) * .16 * uFire * uLevel * flick;
  col *= 1. - uBeat * .72;

  float body;
  vec3 fl = flames(g, body);
  col = mix(col, col * .35, body * .8) + fl * vec3(3.1, 1.22, .42);
  float sp = length((g - uSeed) * vec2(1.5, 1.));
  col += vec3(3.2, 1.35, .28) * uSpark * (exp(-sp * 190.) * 2. + .16 * exp(-sp * 24.));

  float vig = smoothstep(1.35, .35, length((s - vec2(.5, .55)) * vec2(1.05, 1.)));
  col *= mix(1., vig, .25 + .5 * smoothstep(.7, 1., uT));

  gl_FragColor = vec4(film(col, s), uAlpha);
  #include <colorspace_fragment>
}`
