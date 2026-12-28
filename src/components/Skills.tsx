import { Reveal } from "./Reveal";
import { useLanguage } from "../context/LanguageContext";
import { getSkills } from "../data/skills";

export function Skills() {
  const { language } = useLanguage();
  const en = language === "en";

  return (
    <section id="skills" className="sec night" data-tone="dark">
      <div className="wrap">
        <Reveal><h2 className="title">{en ? "Skills" : "المهارات"}</h2></Reveal>
        <div className="skills">
          {getSkills(language).map((c, i) => (
            <Reveal key={c.category} delay={i * 0.08}>
              <h3>{c.category}</h3>
              <p className="skills__label">{en ? "Strongest" : "الأقوى"}</p>
              <ul className="skills__top">{c.strongest.map((s) => <li key={s}><bdi>{s}</bdi></li>)}</ul>
              <p className="skills__label">{en ? "Also work with" : "أعمل أيضاً مع"}</p>
              <ul>{c.also.map((s) => <li key={s}><bdi>{s}</bdi></li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
