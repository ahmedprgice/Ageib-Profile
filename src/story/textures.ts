import * as THREE from "three";
import type { Mode } from "../context/ModeContext";
import { SOURCE, classify } from "./code";

export const COLS = 62, ROWS = 22;
const FACE = '"JetBrains Mono Variable", ui-monospace, Consolas, monospace';

/** ASCII 32 to 127 in a 16 by 6 sheet. Redrawn once the code font has loaded. */
export function glyphSheet() {
  const cw = 72, ch = 122;
  const cv = document.createElement("canvas");
  cv.width = cw * 16; cv.height = ch * 6;
  const g = cv.getContext("2d")!;
  const t = new THREE.CanvasTexture(cv);
  t.anisotropy = 8;
  const draw = () => {
    g.fillStyle = "#000"; g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `600 92px ${FACE}`;
    for (let i = 0; i < 95; i++) g.fillText(String.fromCharCode(32 + i), (i % 16) * cw + cw / 2, Math.floor(i / 16) * ch + ch / 2 + 4);
    t.needsUpdate = true;
  };
  draw();
  document.fonts?.load(`600 92px ${FACE}`).then(draw, () => {});
  return t;
}

/** The editor's text, line numbers included: red is the glyph, green its syntax colour (4 is the blinking cursor) */
export function editorChart(mode: Mode) {
  const px = new Uint8Array(COLS * ROWS * 4), last = SOURCE[mode].length - 1;
  for (let y = 0; y < ROWS; y++) {
    const code = SOURCE[mode][y] ?? "";
    const line = String(y + 1).padStart(2) + "  " + code;
    const cls = [3, 3, 3, 3, ...classify(code)];
    for (let x = 0; x < COLS; x++) {
      const i = (y * COLS + x) * 4;
      if (y === last && x === line.length) cls[x] = 4;
      px[i] = x < line.length ? line.charCodeAt(x) - 32 : 0; px[i + 1] = cls[x] ?? 0; px[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(px, COLS, ROWS);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}
