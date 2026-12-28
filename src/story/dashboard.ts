import * as THREE from "three";
import { getProjects } from "../data/projects";
import { getSkills } from "../data/skills";

const W = 1440, H = 810;
const INK = "#eaf0fb", DIM = "#a3adc2", RULE = "rgba(234,240,251,.14)", BAR = "#17b890";

/* Start and end month of each role in the Experience section. No end means it is current. */
const ROLES: [string, [number, number], [number, number]?][] = [
  ["Urban Sea Enviro", [2025, 6]],
  ["iWISERS", [2025, 7], [2025, 10]],
  ["INTERTEK", [2024, 11], [2025, 5]],
];

/** This page's own skills, tools and roles, charted. */
export function dashboard() {
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d")!;
  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 8;

  const [code, data] = getSkills("en");
  const strongest = ["Python", ...data.strongest].filter((n) => n !== "Python" || code.strongest.includes(n));
  const also = [...code.also.filter((n) => n === "SQL"), ...data.also];
  const count = new Map<string, number>();
  getProjects("en").forEach((p) => p.tech.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
  const tools = [...count].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const text = (s: string, x: number, y: number, size: number, color = INK, weight = 500, align: CanvasTextAlign = "left") => {
    g.font = `${weight} ${size}px "Alexandria Variable", system-ui, sans-serif`;
    g.fillStyle = color; g.textAlign = align; g.textBaseline = "middle"; g.fillText(s, x, y);
  };
  const bar = (x: number, y: number, w: number, h: number) => {
    g.fillStyle = BAR; g.beginPath(); g.roundRect(x, y - h / 2, w, h, [0, 4, 4, 0]); g.fill();
  };
  const panel = (x: number, y: number, w: number, h: number, title: string) => {
    g.fillStyle = "#10151f"; g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill();
    text(title, x + 28, y + 38, 22, INK, 600);
  };

  const draw = () => {
    g.fillStyle = "#0a0d15"; g.fillRect(0, 0, W, H);
    text("Ahmed Ageib, in data", 48, 58, 36, INK, 650);

    panel(48, 104, 700, 658, "Projects using each tool");
    const unit = 330 / Math.max(...tools.map(([, n]) => n));
    tools.forEach(([name, n], i) => {
      const y = 222 + i * (500 / tools.length);
      text(name, 316, y, 22, DIM, 450, "right");
      bar(336, y, n * unit, 34);
      text(String(n), 336 + n * unit + 14, y, 24, INK, 600);
    });

    panel(772, 104, 620, 330, "Data skills");
    text("Strongest", 800, 190, 18, DIM, 450);
    strongest.forEach((n, i) => text(n, 800, 230 + i * 42, 23, INK, 600));
    text("Also work with", 1092, 190, 18, DIM, 450);
    also.forEach((n, i) => text(n, 1092, 230 + i * 42, 19, INK, 450));

    panel(772, 458, 620, 304, "Roles over time");
    const now = new Date(), at = (y: number, m: number) => (y - 2024) * 12 + m - 1;
    const a = at(2024, 10), b = at(now.getFullYear(), now.getMonth() + 2), x = (m: number) => 980 + ((m - a) / (b - a)) * 380;
    for (let y = 2025; y <= now.getFullYear(); y++) {
      g.fillStyle = RULE; g.fillRect(x(at(y, 1)), 526, 1, 186);
      text(String(y), x(at(y, 1)), 732, 17, DIM, 450, "center");
    }
    ROLES.forEach(([name, s, e], i) => {
      const y = 556 + i * 60, x0 = x(at(...s)), x1 = x(e ? at(...e) + 1 : at(now.getFullYear(), now.getMonth() + 1) + 1);
      text(name, 962, y, 19, DIM, 450, "right");
      g.fillStyle = BAR; g.beginPath(); g.roundRect(x0, y - 10, x1 - x0, 20, 4); g.fill();
    });
    tex.needsUpdate = true;
  };
  draw();
  document.fonts?.load('600 22px "Alexandria Variable"').then(draw, () => {});
  return tex;
}
