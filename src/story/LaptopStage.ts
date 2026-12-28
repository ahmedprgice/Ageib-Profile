import * as THREE from "three";
import { clamp01, ramp } from "./ease";
import { ACCENT, type Mode } from "../context/ModeContext";
import { COLS, ROWS, editorChart, glyphSheet } from "./textures";
import { dashboard } from "./dashboard";
import { shellVert, shellFrag, keyVert, keyFrag, flatVert, screenFrag, floorFrag } from "./shaders";

THREE.ColorManagement.enabled = false;

type Uniforms = Record<string, THREE.IUniform>;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A rounded, bevelled slab in the xy plane, its front face at z = 0 */
function slab(w: number, h: number, r: number, t: number, bevel: number) {
  const s = new THREE.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  const g = new THREE.ExtrudeGeometry(s, { depth: t - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 10 });
  return g.translate(0, 0, bevel - t);
}

const TILT = 0.24, HINGE = new THREE.Vector3(0, 0.03, -1.03);
const SCREEN_W = 3.04, SCREEN_H = 1.71, SCREEN_Y = 1.0;
const FACE = new THREE.Vector3(0, SCREEN_Y, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), -TILT).add(HINGE);
/** Outer corners of the laptop, used to fit it into a space on the page */
const CORNERS = [-1.6, 1.6].flatMap((x) => [
  ...[-1.06, 1.06].flatMap((z) => [new THREE.Vector3(x, -0.12, z), new THREE.Vector3(x, 0.03, z)]),
  new THREE.Vector3(x, SCREEN_Y + 0.94, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), -TILT).add(HINGE),
]);
const MIDDLE = new THREE.Vector3(0, 0.6, -0.25);
const FOV = 35, TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));

const KEYS: [string, number][][] = [
  [..."`1234567890-="].map((c) => [c, 1] as [string, number]).concat([[" ", 1.5]]),
  [[" ", 1.5], ...[..."QWERTYUIOP[]\\"].map((c) => [c, 1] as [string, number])],
  [[" ", 1.75], ...[..."ASDFGHJKL;'"].map((c) => [c, 1] as [string, number]), [" ", 1.75]],
  [[" ", 2.25], ...[..."ZXCVBNM,./"].map((c) => [c, 1] as [string, number]), [" ", 2.25]],
  [[" ", 1.25], [" ", 1.25], [" ", 1.25], [" ", 6], [" ", 1.1875], [" ", 1.1875], [" ", 1.1875], [" ", 1.1875]],
];

/** Where the camera sits: angles and distance around a target, and where that target lands on the page */
type Pose = { az: number; el: number; dist: number; at: THREE.Vector3; sx: number; sy: number };

/** A band of the page, in pixels from its top, that the laptop has to itself. Null when it sits beside the text. */
export type Band = { top: number; bottom: number } | null;
type Fit = { dist: number; sx: number; sy: number };

export type StageOptions = { canvas: HTMLCanvasElement; product: string; still: boolean; mode: Mode };

/** A laptop engraved with code. Its screen types out a profile as code, or charts this page's data. Scrolling ends on a finished product. */
export class LaptopStage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(FOV, 1, 0.05, 80);
  private shared: Uniforms; private screenU: Uniforms; private floorU: Uniforms;
  private texts: Partial<Record<Mode, THREE.Texture>> = {};
  private charts?: THREE.Texture;
  private born = 0;
  private typed = 0; // how much of the code has been typed, 0 to 1
  private blank: THREE.DataTexture;
  private accent: THREE.Color; private target: THREE.Color;
  private aim = new THREE.Vector2(); private look = new THREE.Vector2();
  private w = 1; private h = 1; private quality = 1;
  private spent = 0; private frames = 0; private before = 0; private settled = false;
  private mode: Mode; private still: boolean;
  private heroFit: Fit | null = null; private endFit: Fit | null = null;

  constructor({ canvas, product, still, mode }: StageOptions) {
    this.still = still; this.mode = mode;
    this.accent = new THREE.Color(ACCENT[mode]); this.target = this.accent.clone();
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setClearColor(0, 0);

    const final = new THREE.TextureLoader().load(product);
    final.anisotropy = 8;
    this.blank = new THREE.DataTexture(new Uint8Array([8, 10, 16, 255]), 1, 1); this.blank.needsUpdate = true;

    this.shared = {
      uAccent: { value: this.accent }, uTime: { value: 0 }, uReveal: { value: still ? 1 : 0 }, uOn: { value: still ? 1 : 0 },
      uGlyphs: { value: glyphSheet() }, uText: { value: this.text(mode) }, uCells: { value: new THREE.Vector2(COLS, ROWS) },
    };
    this.screenU = {
      ...this.shared, uNext: { value: this.picture(mode) }, uFinal: { value: final },
      uSweep: { value: still ? 1 : 0 }, uCode: { value: 0 }, uShip: { value: 0 },
    };
    if (still) this.typed = 1;
    this.floorU = { ...this.shared, uPaper: { value: 0 } };
    const mat = (uniforms: Uniforms, vertexShader: string, fragmentShader: string, extra: THREE.ShaderMaterialParameters = {}) =>
      new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, ...extra });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 6).rotateX(-Math.PI / 2), mat(this.floorU, flatVert, floorFrag, { transparent: true, depthWrite: false }));
    floor.position.set(0, -0.125, 0.1);
    floor.renderOrder = -1;
    const base = new THREE.Mesh(slab(3.2, 2.12, 0.13, 0.12, 0.018).rotateX(-Math.PI / 2), mat({ ...this.shared, uLid: { value: 0 } }, shellVert, shellFrag));
    const lid = new THREE.Group();
    lid.position.copy(HINGE); lid.rotation.x = -TILT;
    const cover = new THREE.Mesh(slab(3.2, 1.96, 0.11, 0.055, 0.012), mat({ ...this.shared, uLid: { value: 1 } }, shellVert, shellFrag));
    cover.position.y = SCREEN_Y - 0.04;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN_W, SCREEN_H), mat(this.screenU, flatVert, screenFrag));
    screen.position.set(0, SCREEN_Y, 0.003);
    lid.add(cover, screen);
    this.scene.add(floor, base, lid, this.keyboard(mat({ ...this.shared }, keyVert, keyFrag)));
  }

  private keyboard(material: THREE.Material) {
    const unit = 2.84 / 14.5, gap = 0.024, size = unit - gap;
    const g = slab(size, size, 0.024, 0.034, 0.007).rotateX(-Math.PI / 2).translate(0, 0.034, 0);
    const all = KEYS.flatMap((row, z) => {
      let x = -7.25;
      return row.map(([c, w]) => { const k = { c, w, x: x + w / 2, z }; x += w; return k; });
    });
    const mesh = new THREE.InstancedMesh(g, material, all.length), info = new Float32Array(all.length * 3), m = new THREE.Matrix4();
    all.forEach((k, i) => {
      const wide = (k.w * unit - gap) / size;
      mesh.setMatrixAt(i, m.makeScale(wide, 1, 1).setPosition(k.x * unit, 0, -0.41 + (k.z - 2) * unit));
      info.set([k.c.charCodeAt(0) - 32, wide, (Math.sin(i * 91.7) * 4375.5) % 1 * 0.5 + 0.5], i * 3);
    });
    g.setAttribute("aKey", new THREE.InstancedBufferAttribute(info, 3));
    mesh.frustumCulled = false;
    return mesh;
  }

  /** Each mode's code, and the charts, are drawn the first time they are needed. */
  private picture(m: Mode) { return m === "data" ? (this.charts ??= dashboard()) : this.blank; }
  private text(m: Mode) { return (this.texts[m] ??= editorChart(m)); }

  /** Compile the shaders without blocking the page. */
  compile() { return this.renderer.compileAsync(this.scene, this.cam); }

  /**
   * Draw fewer pixels on devices that can't keep up. If that doesn't make frames faster, the frame rate
   * is capped by something else (battery saver, a background window), so go back to full sharpness.
   */
  private pace(dt: number) {
    if (this.settled || this.born < 2.5 || dt > 0.09) return;
    this.spent += dt;
    if (++this.frames < 50) return;
    const now = this.spent / this.frames;
    this.spent = this.frames = 0;
    if (this.before && now > this.before * 0.85) { this.quality = 1; this.settled = true; }
    else if (now > 0.026 && this.quality > 0.7) { this.before = now; this.quality -= 0.2; }
    else { this.before = 0; return; }
    this.resize(this.w, this.h);
  }

  setMode(mode: Mode) {
    if (this.mode === mode) return;
    this.mode = mode;
    this.target.set(ACCENT[mode]);
    this.shared.uText.value = this.text(mode);
    this.screenU.uNext.value = this.picture(mode);
    this.screenU.uSweep.value = this.typed = this.still ? 1 : 0;
  }
  setPointer(x: number, y: number) { this.aim.set(x, y); }

  resize(w: number, h: number) {
    this.w = w; this.h = h;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 700 ? 1.75 : 1.6) * this.quality);
    this.renderer.setSize(w, h, false);
  }

  /** Where the page has room for the laptop: under the summary at the start, above the details at the end. */
  setBands(hero: Band, end: Band) {
    this.heroFit = hero && this.fitTo(hero, -0.36, 0.34);
    this.endFit = end && this.fitTo(end, -0.3, 0.24);
  }

  /** Distance and offset that put the whole laptop inside a band, seen from the given angle. */
  private fitTo({ top, bottom }: { top: number; bottom: number }, az: number, el: number): Fit {
    const { w, h } = this, cam = new THREE.PerspectiveCamera(FOV, w / h, 0.05, 80), v = new THREE.Vector3();
    // On very short screens keep a readable size and let the laptop run off the bottom edge.
    const roomW = w * 0.86, roomH = Math.max(bottom - top, Math.min(w * 0.42, 260));
    let dist = 8, box = { x0: 0, x1: 0, y0: 0, y1: 0 };
    for (let i = 0; i < 8; i++) {
      cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist).add(MIDDLE);
      cam.lookAt(MIDDLE); cam.updateMatrixWorld();
      const at = CORNERS.map((c) => v.copy(c).project(cam).clone());
      box = { x0: Math.min(...at.map((c) => c.x)), x1: Math.max(...at.map((c) => c.x)), y0: Math.min(...at.map((c) => c.y)), y1: Math.max(...at.map((c) => c.y)) };
      dist = Math.max(3.4, dist * Math.max(((box.x1 - box.x0) * w) / 2 / roomW, ((box.y1 - box.y0) * h) / 2 / roomH));
    }
    return { dist, sx: -(box.x0 + box.x1) / 2, sy: 1 - (2 * top + roomH) / h - (box.y0 + box.y1) / 2 };
  }

  /** p is the story position, 0 to 1. time is in seconds. */
  render(p: number, time: number, dt: number) {
    const { still, w, h } = this, t = still ? 0 : time, aspect = w / h, u = this.screenU;
    this.accent.lerp(this.target, still ? 1 : 1 - Math.exp(-dt * 5));
    this.look.lerp(this.aim, still ? 0 : 1 - Math.exp(-dt * 3));
    this.shared.uTime.value = t;
    if (!still) {
      this.born += dt;
      this.pace(dt);
      this.shared.uReveal.value = clamp01(this.born / 1.5);
      this.shared.uOn.value = ramp(this.born, 0.7, 1.4);
    }

    // ---- software types the profile; data draws the charts, and turns to code on the way in
    if (!still && this.born > 1.1) {
      u.uSweep.value = Math.min(1, u.uSweep.value + dt / 1.3);
      this.typed = Math.min(1, this.typed + dt / 5);
    }
    const scrolled = ramp(p, 0.1, 0.3);
    u.uCode.value = this.mode === "software" ? Math.max(this.typed, scrolled) : scrolled;
    u.uShip.value = clamp01((p - 0.5) / 0.22);

    // ---- camera: beside the summary, into the code, back out to the finished product
    const tall = clamp01((1.25 - aspect) / 0.7);
    const fit = (share: number) => Math.max(3.3 / (2 * TAN * aspect * share), 4.6);
    const sway = still ? 0 : Math.sin(t * 0.35) * 0.05;
    const hero: Pose = {
      az: (this.heroFit ? -0.36 : -0.5) + sway + this.look.x * 0.12, el: 0.34 - this.look.y * 0.07, at: MIDDLE,
      ...(this.heroFit ?? { dist: fit(0.4), sx: 0.47, sy: -0.06 }),
    };
    const d = mix(1.4, 2.35, tall), hw = d * TAN * aspect, room = Math.max(0, SCREEN_W / 2 - hw - 0.02);
    const code: Pose = {
      az: 0, el: TILT, dist: Math.min(d, (SCREEN_W / 2 - 0.02) / (TAN * aspect)),
      at: FACE.clone().add(new THREE.Vector3(-Math.min(room, mix(0.62, 1.05, tall)), mix(0.24, 0, tall), 0)), sx: 0, sy: 0,
    };
    const end: Pose = {
      az: -0.3 + sway * 0.6 + this.look.x * 0.08, el: 0.24 - this.look.y * 0.05, at: MIDDLE,
      ...(this.endFit ?? { dist: fit(0.42), sx: 0.4, sy: 0 }),
    };
    const into = ramp(p, 0.07, 0.34), out = ramp(p, 0.5, 0.76);
    const [a, b, k] = out > 0 ? [code, end, out] : [hero, code, into];
    const az = mix(a.az, b.az, k), el = mix(a.el, b.el, k), dist = a.dist * Math.pow(b.dist / a.dist, k);
    const at = a.at.clone().lerp(b.at, k);
    this.cam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(dist).add(at);
    this.cam.lookAt(at);
    this.cam.aspect = aspect;
    this.cam.updateProjectionMatrix();
    this.cam.projectionMatrix.elements[8] = -mix(a.sx, b.sx, out > 0 ? Math.sqrt(k) : k);
    this.cam.projectionMatrix.elements[9] = -mix(a.sy, b.sy, k);
    this.floorU.uPaper.value = ramp(p, 0.68, 0.8);

    this.renderer.render(this.scene, this.cam);
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (m.material as THREE.Material | undefined)?.dispose?.();
    });
    [...Object.values(this.texts), this.screenU.uFinal.value, this.shared.uGlyphs.value, this.blank].forEach((t) => t.dispose());
    this.charts?.dispose();
    this.renderer.dispose();
  }
}
