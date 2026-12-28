import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { useLanguage } from "../context/LanguageContext";
import { getSkills } from "../data/skills";

export function Skills() {
  const { language } = useLanguage();

  const skillCategories = getSkills(language);
  const en = language === "en";

  return (
    <section id="skills" className="sec night" data-tone="dark">
      <div className="wrap">
        <Reveal><h2 className="title">{en ? "Skills" : "المهارات"}</h2></Reveal>
        <div className="skills">
          {skillCategories.map((c, i) => (
            <Reveal key={c.category} delay={i * 0.08}>
              <h3>{c.category}</h3>
              <ul>
                {c.skills.map((s) => (
                  <li key={s.name}>
                    <span className="skill__name">{s.name}</span>
                    <span className="skill__pct">{s.level}%</span>
                    <span className="skill__bar" aria-hidden="true">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: "easeOut" }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
