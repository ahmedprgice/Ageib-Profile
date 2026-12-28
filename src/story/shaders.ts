const GLYPH = /* glsl */ `
uniform sampler2D uGlyphs;
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
/* index into the 16 by 6 sheet; p is 0..1 inside the cell, y up; dx and dy are the cell derivatives */
float glyph(float i, vec2 p, vec2 dx, vec2 dy){
  vec2 s = vec2(16.0, 6.0);
  vec2 o = vec2(mod(i, 16.0), floor(i/16.0));
  vec2 uv = vec2((o.x + p.x)/s.x, 1.0 - (o.y + 1.0 - p.y)/s.y);
  return textureGrad(uGlyphs, uv, dx/s, dy/s).r;
}`;

const LIGHT = /* glsl */ `
vec3 metal(vec3 base, vec3 N, vec3 V, vec3 accent){
  float d = max(dot(N, normalize(vec3(-0.5, 0.9, 0.6))), 0.0);
  vec3 R = reflect(-V, N);
  float sky = smoothstep(0.1, 0.95, R.y)*0.5 + smoothstep(0.55, 0.9, dot(R, normalize(vec3(-0.75, 0.45, 0.4))))*0.8;
  float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  return base*(0.45 + 0.9*d) + vec3(0.62, 0.70, 0.88)*sky*0.10 + accent*fr*0.35;
}`;

export const shellVert = /* glsl */ `
varying vec3 vL; varying vec3 vNl; varying vec3 vN; varying vec3 vP;
void main(){ vL = position; vNl = normal; vec4 w = modelMatrix*vec4(position, 1.0); vP = w.xyz;
  vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`;

/* The case: dark metal engraved with source code, which assembles character by character. */
export const shellFrag = /* glsl */ `
varying vec3 vL; varying vec3 vNl; varying vec3 vN; varying vec3 vP;
uniform vec3 uAccent; uniform float uTime; uniform float uReveal; uniform float uLid; uniform sampler2D uText; uniform vec2 uCells;
${GLYPH}${LIGHT}
float box(vec2 p, vec2 b, float r){ vec2 d = abs(p) - b + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
void main(){
  vec3 a = abs(vNl);
  vec2 s = a.y > max(a.x, a.z) ? vec2(vL.x, -vL.z) : a.z > a.x ? vL.xy : vec2(vL.z, vL.y);
  vec2 k = vec2(1.0/0.05, 1.0/0.082), c = s*k + 40.0, id = floor(c), p = fract(c);
  vec4 t = texture2D(uText, (vec2(id.x, -id.y) + 0.5)/uCells);
  float gone = hash(id + 1.7) + 0.06 - uReveal*1.2;
  float ink = glyph(floor(t.r*255.0 + 0.5), p, dFdx(s)*k, dFdy(s)*k);
  if (gone > 0.0 && (ink < 0.3 || gone > 0.25)) discard;

  vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
  bool deck = uLid < 0.5 && vNl.y > 0.6;
  bool bezel = uLid > 0.5 && vNl.z > 0.6;
  float etched = 1.0;
  vec3 base = vec3(0.085, 0.098, 0.140);
  if (deck) {
    float well = box(vL.xz - vec2(0.0, -0.41), vec2(1.45, 0.52), 0.05);
    float pad = box(vL.xz - vec2(0.0, 0.58), vec2(0.52, 0.32), 0.05), fw = fwidth(pad);
    etched = smoothstep(0.0, 0.03, min(well, pad));
    base = mix(base*0.35, base, smoothstep(-0.004, 0.006, well));
    base += 0.10*(1.0 - smoothstep(0.004, 0.004 + fw*1.5, abs(pad)));
  }
  if (bezel) { base = vec3(0.012, 0.014, 0.022); etched = 0.0; }
  vec3 o = metal(base, N, V, uAccent*(bezel ? 0.3 : 1.0));
  float wave = pow(0.5 + 0.5*sin(vL.x*1.5 + vL.z*2.1 - uTime*0.8), 6.0);
  o += ink*etched*mix(vec3(0.10, 0.12, 0.18), mix(uAccent, vec3(1.0), 0.2)*0.75, wave);
  if (deck) o += uAccent*0.16*exp(-(vL.z + 1.05)*1.3);
  o += mix(uAccent, vec3(1.0), 0.4)*ink*smoothstep(-0.25, 0.0, gone)*step(uReveal, 0.999);
  gl_FragColor = vec4(o, 1.0);
}`;

export const keyVert = /* glsl */ `
attribute vec3 aKey; /* character, width in keys, random */
varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vKey; varying float vHit;
uniform float uTime; uniform float uReveal;
float h1(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
void main(){
  float beat = uTime*7.0, on = step(0.965, h1(vec2(floor(beat), aKey.z*97.0)));
  vHit = on*(1.0 - fract(beat));
  vKey = aKey; vL = vec3(position.x*aKey.y, position.yz);
  float grow = smoothstep(aKey.z*0.7, aKey.z*0.7 + 0.3, uReveal);
  vec4 w = modelMatrix*instanceMatrix*vec4(position*vec3(grow, grow, grow) - vec3(0.0, vHit*0.014, 0.0), 1.0);
  vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
export const keyFrag = /* glsl */ `
varying vec3 vL; varying vec3 vN; varying vec3 vP; varying vec3 vKey; varying float vHit; uniform vec3 uAccent;
${GLYPH}${LIGHT}
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
  vec2 c = vec2(vL.x, -vL.z)/vec2(0.066, 0.112) + 0.5;
  float inside = step(0.0, min(min(c.x, c.y), min(1.0 - c.x, 1.0 - c.y)))*step(0.5, N.y);
  float ink = glyph(vKey.x, clamp(c, 0.0, 1.0), dFdx(c), dFdy(c))*inside;
  vec3 o = metal(vec3(0.055, 0.063, 0.092), N, V, uAccent);
  o += uAccent*(1.0 - max(N.y, 0.0))*0.25 + uAccent*vHit*0.7;
  o = mix(o, mix(vec3(0.66, 0.73, 0.88), vec3(1.0), vHit), ink*0.9);
  gl_FragColor = vec4(o, 1.0);
}`;

export const flatVert = /* glsl */ `
varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }`;

/* The display. Every change of picture is typed: a row of code lands first, then resolves into the image. */
export const screenFrag = /* glsl */ `
varying vec2 vUv; uniform sampler2D uNext; uniform sampler2D uFinal; uniform sampler2D uText;
uniform vec2 uCells; uniform vec3 uAccent; uniform float uTime; uniform float uOn;
uniform float uSweep; uniform float uCode; uniform float uShip;
${GLYPH}
void main(){
  vec2 c = vUv*uCells, id = floor(c), p = fract(c);
  float row = uCells.y - 1.0 - id.y, order = (row + id.x/uCells.x)/uCells.y, r = hash(id);
  vec4 t = texture2D(uText, vec2(id.x + 0.5, row + 0.5)/uCells);
  float cls = floor(t.g*255.0 + 0.5);
  vec2 dx = dFdx(c), dy = dFdy(c);
  float ink = glyph(floor(t.r*255.0 + 0.5), p, dx, dy);
  float noise = glyph(floor(hash(id + floor(uTime*9.0))*94.0) + 1.0, p, dx, dy);
  vec3 ground = vec3(0.030, 0.036, 0.058), hot = mix(uAccent, vec3(1.0), 0.55);
  vec3 tint = cls < 0.5 ? vec3(0.86, 0.90, 0.98) : cls < 1.5 ? mix(uAccent, vec3(1.0), 0.38) : cls < 2.5 ? vec3(1.0, 0.76, 0.44) : vec3(0.46, 0.53, 0.68);
  vec3 code = mix(ground, tint, ink);
  if (cls > 3.5) code = mix(ground, hot, step(p.x, 0.86)*step(0.08, p.y)*step(p.y, 0.92)*step(0.5, fract(uTime*0.9)));

  vec3 next = texture2D(uNext, vUv).rgb, last = texture2D(uFinal, vUv).rgb;
  float f = uSweep*1.31 - order;
  vec3 o = f < 0.0 ? ground : f < 0.08 + r*0.22 ? mix(ground, mix(textureLod(uNext, (id + 0.5)/uCells, 4.0).rgb*1.4 + 0.12, hot, 1.0 - smoothstep(0.0, 0.05, f)), noise) : next;

  float w = uCode*1.06 - order;
  if (w > 0.0) o = mix(code, hot, (1.0 - smoothstep(0.0, 0.03, w))*max(ink, 0.25)*step(uCode, 0.999));

  float s = uShip*1.31 - order;
  if (s > 0.0) o = s < 0.08 + r*0.22 ? mix(ground, mix(textureLod(uFinal, (id + 0.5)/uCells, 4.0).rgb*1.4 + 0.12, hot, 1.0 - smoothstep(0.0, 0.05, s)), noise) : last;

  gl_FragColor = vec4(o*uOn, 1.0);
}`;

/* Light spilled under the laptop on the dark scene, a soft shadow on the light one */
export const floorFrag = /* glsl */ `
varying vec2 vUv; uniform vec3 uAccent; uniform float uPaper; uniform float uOn;
void main(){
  vec2 q = (vUv - 0.5)*2.0;
  float d = length(max(abs(q) - vec2(0.36, 0.30), 0.0)*vec2(1.55, 1.42));
  float a = pow(1.0 - smoothstep(0.0, 1.0, d), 2.2);
  gl_FragColor = vec4(mix(uAccent*0.8, vec3(0.05, 0.07, 0.14), uPaper), a*mix(0.27, 0.34, uPaper)*uOn);
}`;
