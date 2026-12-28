import { useLanguage } from "../context/LanguageContext";
import { getProjects, type Project } from "../data/projects";
import { Reveal } from "./Reveal";
import { SnakeBoard } from "./SnakeBoard";

export function ProjectArt({ project }: { project: Project }) {
  if (project.image.includes("snake")) return <SnakeBoard />;
  return <img className="art" src={project.image} alt="" loading="lazy" />;
}

export function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  const { language } = useLanguage();
  const en = language === "en";
  const projects = getProjects(language);

  return (
    <section id="projects" className="sec paper" data-tone="light">
      <div className="wrap">
        <Reveal><h2 className="title">{en ? "Projects" : "المشاريع"}</h2></Reveal>
        <div className="shop__grid">
          {projects.map((p, i) => {
            const [title, subtitle] = p.name.split(" – ");
            return (
              <Reveal key={p.image} className={`item item--${i + 1}`} delay={(i % 3) * 0.08}>
                <button type="button" className="item__btn" onClick={() => onOpen(p)}>
                  <span className="item__art"><ProjectArt project={p} /></span>
                  <span className="item__name">{title}</span>
                  {subtitle && <span className="item__sub">{subtitle}</span>}
                  <span className="item__tech">{p.tech.slice(0, 4).join(en ? ", " : "، ")}</span>
                  <span className="link">{en ? "See details" : "عرض التفاصيل"}</span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
