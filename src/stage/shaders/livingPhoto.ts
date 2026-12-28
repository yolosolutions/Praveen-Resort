import { COMMON } from './common'

/**
 * One photograph whose light can be changed.
 * mask.r = sky, mask.g = house and garden lamps, mask.b = pool light.
 */
export const LIVING_PHOTO = COMMON + /* glsl */ `
uniform sampler2D uPhoto, uMask, uFlame;
uniform vec4 uView;
uniform float uHorizon, uLamps, uPool, uFire, uLevel, uSpark, uBeat, uAlpha, uGlint, uShade, uHasFlame, uHush, uExpose, uFloor, uSweep, uSide, uDapple, uHaze;
uniform vec4 uFlameBox;
uniform vec3 uBurner; // height, start and slope of the burner inside that box
uniform vec4 uLit;   // four stretches of lamps, left to right
uniform vec3 uCuts;  // where they meet
uniform vec2 uShift, uPit, uSeed;

vec3 flames(vec2 p, out float body){
  vec2 f = (p - uFlameBox.xy) / uFlameBox.zw;
  body = 0.;
  if (uHasFlame < .5 || uFire < .01 || f.x < 0. || f.x > 1. || f.y > 1.) return vec3(0.);
  float base = uBurner.x - (f.x - uBurner.y) * uBurner.z;     // the pit runs diagonally through the photograph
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
  vec2 gp = clamp(g, .002, .998);
  if (g.y > .998) gp.y = 1.996 - g.y;         // open ground carries on past the edge of the photograph
  vec3 ph = textureLod(uPhoto, clamp(gp, .002, .998), 0.).rgb;

  float cloud = smoothstep(.10, .62, ph.r) * m.r * smoothstep(.0, .22, g.y);
  vec3 air = sky(p, uHorizon, cloud);

  ph *= uExpose * (1. - uFloor * .92 * smoothstep(1.02, 1.16, g.y)); // at night the borrowed ground fades to nothing
  float lum = dot(ph, vec3(.2126, .7152, .0722));
  float day = smoothstep(.62, .1, uT);
  ph = mix(ph, vec3(lum) * vec3(.74,.76,.78), m.g * day * .72);   // rooms look dim from outside while the sun is up
  ph *= 1. - .8 * smoothstep(.02, .4, m.r) * smoothstep(.6, .9, uT); // no daylight left in the gaps between leaves
  vec3 cut = smoothstep(uCuts - .012, uCuts + .012, vec3(g.x));
  float lit = dot(uLit, vec4(1. - cut.x, cut.x * (1. - cut.y), cut.y * (1. - cut.z), cut.z));
  ph *= 1. - uHush * m.g * mix(1.9, 1., lit);
  vec3 neutral = mix(ph, ph * vec3(1.18, 1.0, .76), .85);
  vec3 col = neutral * ambient();
  vec3 sc = sunCol();
  float dSun = length((g - uSun) * vec2(1.5, 1.));
  float up = smoothstep(uHorizon + .10, uHorizon - .06, uSun.y);
  col += sc * lum * 1.5 * exp(-dSun * 2.1) * up;              // light wrapping round from the sun
  col += sc * .20 * exp(-dSun * 4.2) * up;                    // haze

  col = mix(col, col * vec3(.42, .40, .42), uShade * smoothstep(.62, .98, s.y + (.45 - s.x) * (uAspect < 1. ? 0. : .42))); // tree shade, where the words sit

  if (uDapple > 0.) {                          // a tree somewhere behind you, its shade drawn out along the ground
    vec2 d = vec2(g.x * 3.4 + g.y * 5.2, g.y * 13.) + vec2(uTime * .035, sin(uTime * .21) * .10);
    float leaf = smoothstep(.40, .62, noise(d) * .62 + noise(d * 2.7 + 5.) * .38);
    col *= 1. - uDapple * leaf * smoothstep(.70, .80, g.y) * (1. - m.r);
  }

  // Lamps: the photograph's own light, turned up as the day goes down.
  vec3 lamp = ph * vec3(1.55, 1.02, .52);
  col += lamp * m.g * uLamps * lit;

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

  col = mix(col, skyMid() * .92, uHaze * (1. - m.r) * smoothstep(.20, .05, s.y)); // distance thins the hills behind the menu
  col += vec3(.0074, .0079, .0065) * uFloor;   // night never falls below the brand's charcoal

  // Something passes close by, as it does from a car window, and the next place is on the other side of its shadow.
  float al = uAlpha;
  if (uSide != 0.) {
    vec2 w = s * vec2(uAspect, 1.);
    float q = s.x * .80 + s.y * .34 - mix(-.70, 1.84, uSweep) + (noise(w * 1.7 + uTime * .06) - .5) * .16;
    float bar = smoothstep(.07, .30, s.y);       // it stays thin along the top, where the menu is
    col *= 1. - mix(.30, .93, bar) * (uSide > 0. ? smoothstep(.62, .02, q) : smoothstep(-.62, -.02, q));
    if (uSide > 0.) { float soft = mix(.16, .03, bar); al *= smoothstep(-soft, soft, q); };
  }
  gl_FragColor = vec4(film(col, s), al);
  #include <colorspace_fragment>
}`
