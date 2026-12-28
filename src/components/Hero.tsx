import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useMode } from "../context/ModeContext";
import { getProjects, type Project } from "../data/projects";
import type { LaptopStage } from "../story/LaptopStage";
import { clamp01, ramp } from "../story/ease";
import { ModeSwitch } from "./ModeSwitch";

/** The first screen, readable in a few seconds. Facts match the sections further down. */
const SUMMARY = {
  en: {
    open: "Open to new opportunities",
    role: "Software Engineer & Data Analyst",
    line: "I build web applications and turn data into insights that drive real business value.",
    facts: [
      ["Software", "React, Next.js, TypeScript, Django, Node.js"],
      ["Data", "Python, SQL, Pandas, Excel, Tableau"],
      ["Now", "Data Analyst & Web Developer at Urban Sea Enviro"],
      ["Degree", "Computer Science, Multimedia University Malaysia, GPA 3.34/4.0"],
    ],
  },
  ar: {
    open: "متاح لفرص عمل جديدة",
    role: "مهندس برمجيات ومحلل بيانات",
    line: "أطوّر تطبيقات ويب وأحوّل البيانات إلى رؤى عملية تخلق قيمة حقيقية للأعمال.",
    facts: [
      ["برمجيات", "React، Next.js، TypeScript، Django، Node.js"],
      ["بيانات", "Python، SQL، Pandas، Excel، Tableau"],
      ["حالياً", "محلل بيانات ومطور ويب في Urban Sea Enviro"],
      ["الشهادة", "بكالوريوس علوم الحاسوب، جامعة الوسائط المتعددة، ماليزيا"],
    ],
  },
};

/**
 * The opening scroll story, pinned while the page scrolls:
 * a laptop showing the profile → the code on its screen → a finished product.
 */
export function Hero({ onOpen }: { onOpen: (p: Project) => void }) {
  const { language } = useLanguage();
  const { mode } = useMode();
  const en = language === "en";
  const sum = SUMMARY[language];
  const featured = getProjects(language)[0];
  const [title, subtitle] = featured.name.split(" – ");

  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<LaptopStage | null>(null);
  const part = useRef<Record<string, HTMLElement | null>>({});
  const [flat, setFlat] = useState(false);
  const latestMode = useRef(mode);
  const set = (k: string) => (el: HTMLElement | null) => { part.current[k] = el; };

  useEffect(() => {
    const el = track.current!, cv = canvas.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let s: LaptopStage | null = null, gone = false;

    // The summary is readable first; the laptop loads after it.
    const load = async () => {
      let made: LaptopStage | null = null;
      try {
        const { LaptopStage } = await import("../story/LaptopStage");
        if (gone) return;
        made = new LaptopStage({ canvas: cv, product: featured.image, still, mode: latestMode.current });
        made.resize(cv.clientWidth, cv.clientHeight);
        await made.compile();
        if (gone) return made.dispose();
        made.setMode(latestMode.current);
        s = stage.current = made;
        size();
        cv.style.opacity = "1";
      } catch (e) {
        made?.dispose();
        if (gone) return;
        console.warn("3D unavailable, showing the summary on its own", e);
        cancelAnimationFrame(raf);
        setFlat(true);
      }
    };

    const show = (k: string, o: number, y = 0) => {
      const n = part.current[k];
      if (!n) return;
      n.style.opacity = o.toFixed(3);
      n.style.visibility = o < 0.02 ? "hidden" : "visible";
      n.style.transform = y ? `translate3d(0,${y.toFixed(1)}px,0)` : "";
    };
    // Text that is not centred beside the laptop is stacked with it, so tell the laptop which space is left.
    const stacked = (n: HTMLElement | null) => !!n && getComputedStyle(n).translate === "none";
    const size = () => {
      if (!s) return;
      const { intro, panel, mode: toggle } = part.current, h = cv.clientHeight;
      s.resize(cv.clientWidth, h);
      s.setBands(
        stacked(intro) ? { top: intro!.offsetTop + intro!.offsetHeight + 20, bottom: (toggle?.offsetHeight ? toggle.offsetTop : h) - 20 } : null,
        stacked(panel) ? { top: 76, bottom: panel!.offsetTop - 16 } : null,
      );
    };
    const where = () => {
      const r = el.getBoundingClientRect();
      return clamp01(-r.top / Math.max(1, r.height - innerHeight));
    };
    let p = where(), last = performance.now(), raf = 0, seen = true;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!seen) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const goal = where();
      p = still || Math.abs(goal - p) > 0.4 ? goal : p + (goal - p) * (1 - Math.exp(-dt * 9));
      s?.render(p, now / 1000, dt);

      const out = ramp(p, 0.03, 0.11);
      show("intro", 1 - out, -50 * out);
      show("mode", 1 - out);
      show("macro", ramp(p, 0.29, 0.35) * (1 - ramp(p, 0.47, 0.53)));
      show("line", ramp(p, 0.56, 0.62) * (1 - ramp(p, 0.68, 0.73)));
      show("glow", ramp(p, 0.48, 0.6));
      show("paper", ramp(p, 0.68, 0.8));
      const land = ramp(p, 0.78, 0.88);
      show("panel", land, 24 * (1 - land));
      el.dataset.tone = p > 0.74 ? "light" : "dark";
    };
    raf = requestAnimationFrame(frame);
    const start = setTimeout(load, 60);

    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = performance.now(); });
    io.observe(el);
    const ro = new ResizeObserver(size);
    [cv, part.current.intro, part.current.panel].forEach((n) => n && ro.observe(n));
    const move = (e: PointerEvent) => s?.setPointer((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      gone = true; clearTimeout(start);
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", move);
      s?.dispose(); stage.current = null;
    };
    // the stage is built once; mode changes are pushed in below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { latestMode.current = mode; stage.current?.setMode(mode); }, [mode]);

  return (
    <section ref={track} id="top" className={flat ? "story story--flat" : "story"} data-tone="dark">
      <div className="story__pin">
        <div className="story__bg" />
        <div className="story__glow" ref={set("glow")} style={{ opacity: 0 }} />
        <div className="story__paper" ref={set("paper")} style={{ opacity: 0 }} />

        <canvas ref={canvas} className="story__canvas" style={{ opacity: 0 }} aria-hidden="true" />

        <div className="story__intro" ref={set("intro")}>
          <p className="story__open">{sum.open}</p>
          <h1>Ahmed Ageib</h1>
          <p className="story__role">{sum.role}</p>
          <p className="story__line">{sum.line}</p>
          <dl className="facts">
            {sum.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="story__actions">
            <a className="btn" href="#projects">{en ? "View projects" : "عرض المشاريع"}</a>
            <a className="btn btn--line" href="images/Ahmed_Ageib_CV.pdf" download target="_blank" rel="noopener">
              {en ? "Download CV" : "تحميل السيرة الذاتية"}
            </a>
          </div>
        </div>
        <div className="story__mode" ref={set("mode")}><ModeSwitch /></div>

        <p className="story__caption" ref={set("macro")} style={{ opacity: 0 }}>
          {mode === "software"
            ? en ? <>It starts<br />as code.</> : <>البداية<br />سطور برمجية.</>
            : en ? <>It starts<br />as raw data.</> : <>البداية<br />بيانات خام.</>}
        </p>
        <p className="story__caption story__caption--mid" ref={set("line")} style={{ opacity: 0 }}>
          {en ? <>Then it becomes<br />a product.</> : <>ثم تصبح<br />منتجاً يعمل.</>}
        </p>

        <div className="story__panel" ref={set("panel")} style={{ opacity: 0, visibility: "hidden" }}>
          <h2>{title}</h2>
          <p className="story__sub">{subtitle}</p>
          <p>{featured.description}</p>
          <div className="row">
            <span>{en ? "Built with" : "بُني باستخدام"}</span>
            <span className="tags">{featured.tech.slice(0, 3).map((t) => <i key={t}>{t}</i>)}</span>
          </div>
          <a className="btn btn--wide" href={featured.demo} target="_blank" rel="noopener noreferrer">
            {en ? "Open live demo" : "افتح العرض المباشر"}
          </a>
          <button type="button" className="link" onClick={() => onOpen(featured)}>{en ? "Project details" : "تفاصيل المشروع"}</button>
        </div>
      </div>
    </section>
  );
}
