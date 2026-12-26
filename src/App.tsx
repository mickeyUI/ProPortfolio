import { useEffect, useState } from "react";
import { projects } from "./data";
import Nav from "./components/Nav";
import ScrollProgress from "./components/ScrollProgress";
import Cursor from "./components/Cursor";
import Scene from "./components/Scene";
import Hero from "./components/Hero";
import OrbitSection from "./components/OrbitSection";
import SelectedProjects from "./components/SelectedProjects";
import ProjectsPage from "./components/ProjectsPage";
import ProjectDetail from "./components/ProjectDetail";
import About from "./components/About";
import Contact from "./components/Contact";

type RouteState =
  | { view: "home" }
  | { view: "projects" }
  | { view: "detail"; id: string };

/** Parses the current pathname into one of the app's three views. */
function parseRoute(pathname: string): RouteState {
  const detailMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (detailMatch) return { view: "detail", id: detailMatch[1] };
  if (/^\/projects\/?$/.test(pathname)) return { view: "projects" };
  return { view: "home" };
}

/** Root application component managing client-side routes and scroll background tone shifts. */
export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseRoute(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => setRoute(parseRoute(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (path: string, next: RouteState) => {
    window.history.pushState({}, "", path);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openHome = () => navigate("/", { view: "home" });
  const openProjects = () => navigate("/projects", { view: "projects" });
  const openProject = (id: string) =>
    navigate(`/projects/${id}`, { view: "detail", id });

  const selectedProject =
    route.view === "detail"
      ? projects.find((project) => project.id === route.id)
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
  }, [route]);

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <Cursor />
      <Scene />
      {route.view === "home" && <Nav />}
      <main className="relative">
        {route.view === "detail" && selectedProject ? (
          <ProjectDetail project={selectedProject} onNavigate={openProject} />
        ) : route.view === "projects" ? (
          <ProjectsPage
            onBackHome={openHome}
            onOpenProject={openProject}
          />
        ) : (
          <>
            <Hero />
            <OrbitSection />
            <SelectedProjects
              onOpenProject={openProject}
              onViewAllProjects={openProjects}
            />
            <About />
            <Contact />
          </>
        )}
      </main>
    </div>
  );
}
