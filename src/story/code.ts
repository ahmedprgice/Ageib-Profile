import type { Mode } from "../context/ModeContext";

/* What the laptop's editor shows, up to 22 lines of 58 characters. Keep the facts in line with the page. */
export const SOURCE: Record<Mode, string[]> = {
  software: [
    '// ahmed.ts',
    'import type { Engineer } from "./people";',
    '',
    'export const ahmed: Engineer = {',
    '  name: "Ahmed Ageib",',
    '  roles: ["Software Engineer", "Data Analyst"],',
    '  now: "Urban Sea Enviro",',
    '  degree: "Computer Science, MMU Malaysia",',
    '',
    '  software: [',
    '    "React", "Next.js", "TypeScript",',
    '    "Django", "Node.js",',
    '  ],',
    '  data: [',
    '    "Python", "SQL", "Pandas",',
    '    "Excel", "Tableau",',
    '  ],',
    '',
    '  openToWork: true,',
    '};',
  ],
  data: [
    '# profile_analysis.py',
    'import pandas as pd',
    'import matplotlib.pyplot as plt',
    '',
    'skills = pd.read_csv("skills.csv")',
    'projects = pd.read_json("projects.json")',
    '',
    '# how strong is each skill?',
    'top = (',
    '    skills',
    '    .dropna()',
    '    .sort_values("level", ascending=False)',
    '    .head(8)',
    ')',
    '# which tools show up most?',
    'tools = projects.explode("tech")',
    'usage = tools.groupby("tech").size()',
    '',
    'fig, (left, right) = plt.subplots(1, 2)',
    'top.plot.barh(ax=left)',
    'usage.plot.barh(ax=right)',
    'plt.show()',
  ],
};

const KEY = /^(export|async|function|const|await|return|type|default|import|from|as|if|for|False|True|true)$/;

/** Colour class per character: 0 plain, 1 keyword, 2 string or number, 3 punctuation or comment */
export function classify(line: string): number[] {
  if (/^\s*(\/\/|#)/.test(line)) return [...line].map(() => 3);
  const out: number[] = [];
  for (const [tok] of line.matchAll(/"[^"]*"|[A-Za-z_]\w*|\d[\d.]*|\s+|[^\w\s]/g)) {
    const c = /^["\d]/.test(tok) ? 2 : KEY.test(tok) ? 1 : /^\w/.test(tok) ? 0 : 3;
    for (let i = 0; i < tok.length; i++) out.push(c);
  }
  return out;
}
