import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import type { Project } from "../data/projects";
import { ProjectArt } from "./Projects";

export function ProjectDrawer({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { language } = useLanguage();
  const en = language === "en";
  const [title, subtitle] = (project?.name ?? "").split(" – ");
  return (
    <Dialog.Root open={!!project} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="drawer__veil" />
        <Dialog.Content className="drawer" aria-describedby={undefined}>
          {project && (
            <>
              <div className="drawer__top">
                <Dialog.Title className="drawer__title">{title}</Dialog.Title>
                <Dialog.Close className="drawer__close" aria-label={en ? "Close" : "إغلاق"}><X size={22} /></Dialog.Close>
              </div>
              <div className="drawer__body">
                <div className="drawer__art"><ProjectArt project={project} /></div>
                {subtitle && <p className="drawer__sub">{subtitle}</p>}
                <p>{project.description}</p>
                <h3>{en ? "What I built" : "ما الذي بنيته"}</h3>
                <p>{project.outcome}</p>
                <h3>{en ? "Built with" : "بُني باستخدام"}</h3>
                <p className="tags">{project.tech.map((t) => <i key={t}>{t}</i>)}</p>
              </div>
              <div className="drawer__foot">
                {project.demo && (
                  <a className="btn btn--wide" href={project.demo} target="_blank" rel="noopener noreferrer">{en ? "Open live demo" : "افتح العرض المباشر"}</a>
                )}
                {project.github && (
                  <a className={project.demo ? "link" : "btn btn--wide"} href={project.github} target="_blank" rel="noopener noreferrer">{en ? "View code" : "عرض الكود"}</a>
                )}
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
