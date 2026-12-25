import { useEffect, useState } from "react";
import { projects } from "./data";
import Nav from "./components/Nav";
import ScrollProgress from "./components/ScrollProgress";
import Cursor from "./components/Cursor";
import Scene from "./components/Scene";
import Hero from "./components/Hero";
import OrbitSection from "./components/OrbitSection";
import Work from "./components/Work";
import ProjectDetail from "./components/ProjectDetail";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  const [projectId, setProjectId] = useState<string | null>(() => {
    const match = window.location.pathname.match(/^\/projects\/([^/]+)/);
    return match?.[1] ?? null;
  });

  useEffect(() => {
    const onPopState = () => {
      const match = window.location.pathname.match(/^\/projects\/([^/]+)/);
      setProjectId(match?.[1] ?? null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openProject = (id: string) => {
    window.history.pushState({}, "", `/projects/${id}`);
    setProjectId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectedProject = projectId
    ? projects.find((project) => project.id === projectId)
    : undefined;

  // Section transitions: the page background subtly shifts as each section crosses mid-screen.
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      const sections = document.querySelectorAll<HTMLElement>("[data-tone]");
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) {
          document.body.style.backgroundColor = s.dataset.tone || "";
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <Cursor />
      <Scene />
      {!selectedProject && <Nav />}
      <main className="relative">
        {selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            onNavigate={openProject}
          />
        ) : (
          <>
            <Hero />
            <OrbitSection />
            <Work onOpenProject={openProject} />
            <About />
            <Contact />
          </>
        )}
      </main>
    </div>
  );
}
