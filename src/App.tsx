import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { ProjectDrawer } from "./components/ProjectDrawer";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Recommendations } from "./components/Recommendations";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import type { Project } from "./data/projects";

export default function App() {
  const [project, setProject] = useState<Project | null>(null);

  return (
    <>
      <Navigation />
      <main>
        <Hero onOpen={setProject} />
        <Projects onOpen={setProject} />
        <Skills />
        <Experience />
        <About />
        <Education />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
      <ProjectDrawer project={project} onClose={() => setProject(null)} />
    </>
  );
}
