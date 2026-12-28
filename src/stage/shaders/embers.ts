export const EMBERS_VERT = /* glsl */ `
attribute vec4 aSeed;
uniform float uTime, uRise, uLevel, uAspect, uDpr;
uniform vec2 uPit; // clip space
varying float vA; varying float vHeat;
void main(){
  float speed = mix(.09, .24, aSeed.x) ;
  float life = fract(aSeed.y + uTime * speed);
  // Late in the evening they rise higher, slow down and hang there. The first lamps of the night.
  float high = mix(.55, 1.9, uRise * (.35 + .65 * aSeed.z));
  float y = pow(life, .82) * high;
  float drift = sin(uTime * (.6 + aSeed.z) + aSeed.w * 40.) * .05 + sin(uTime * .23 + aSeed.w * 9.) * .12;
  float x = (aSeed.w - .5) * .26 + drift * life * 2.2 + (aSeed.x - .5) * life * mix(.35, 2.4, uRise);
  gl_Position = vec4(uPit.x + x / uAspect * 1.6, uPit.y + .03 + y, 0., 1.);
  vHeat = 1. - life;
  vA = smoothstep(0., .05, life) * smoothstep(1., mix(.45, .82, uRise), life) * uLevel * (.55 + .45 * sin(uTime * 4. * aSeed.z + aSeed.w * 60.));
  gl_PointSize = mix(1.6, 4.6, aSeed.z * aSeed.z) * uDpr * 3.1;
}`
export const EMBERS_FRAG = /* glsl */ `
varying float vA; varying float vHeat;
void main(){
  float d = length(gl_PointCoord - .5) * 2.;
  float core = smoothstep(.42, .0, d) + .28 * smoothstep(1., .1, d);
  vec3 c = mix(vec3(1., .16, .012), vec3(1., .46, .07), vHeat);
  gl_FragColor = vec4(c * core * vA * 1.4, core * vA);
  #include <colorspace_fragment>
}`
