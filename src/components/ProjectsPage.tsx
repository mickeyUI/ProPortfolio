import { useEffect, useState } from "react";
import { projectCategories, projects, type Project } from "../data";
import { Fade, SplitReveal } from "./Reveal";

/** Converts a category heading into a stable DOM section id. */
function categoryId(category: string) {
  return `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

/** Renders a single project card inside the /projects category grid. */
function ProjectCard({
  project,
  onOpenProject,
}: {
  project: Project;
  onOpenProject: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpenProject(project.id)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] text-left transition-all duration-300 hover:border-white/25 hover:bg-white/[0.045]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#151517]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/80">
            Preview coming soon
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.icon ? (
              <img
                src={project.icon}
                alt=""
                className="h-8 w-8 shrink-0 rounded-[4px] object-cover"
              />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-white/10 bg-white/[0.03] font-mono text-[11px] text-white/80">
                {project.name[0]}
              </span>
            )}
            <h3 className="text-[1.45rem] font-light tracking-[-0.03em] text-neutral-100">
              {project.name}
            </h3>
          </div>
          <span className="text-white/80 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white">
            ↗
          </span>
        </div>

        <p className="project-detail-text mt-4 line-clamp-3 flex-1 text-[14px] leading-relaxed text-white/75">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3.5 border-t border-white/10 pt-4">
          {project.technologies.map((technology) => (
            <span
              key={technology.name}
              title={technology.name}
              className="inline-flex items-center opacity-80 transition-opacity duration-300 group-hover:opacity-100"
              style={{ color: technology.color }}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
                aria-label={technology.name}
              >
                <path d={technology.path} />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

/** Full archive page displaying all projects grouped into stacked category sections with a Notion-style left bookmark rail. */
export default function ProjectsPage({
  onBackHome,
  onOpenProject,
}: {
  onBackHome: () => void;
  onOpenProject: (id: string) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<string>(projectCategories[0]);

  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.35;
      let current: string = projectCategories[0];
      for (const category of projectCategories) {
        const el = document.getElementById(categoryId(category));
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = category;
        }
      }
      setActiveCategory(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const jumpTo = (category: string) => {
    const el = document.getElementById(categoryId(category));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveCategory(category);
    }
  };

  return (
    <section
      data-tone="#0e0e10"
      className="relative z-10 min-h-[100svh] px-5 pb-28 pt-8 sm:px-8 md:pb-36 md:pt-12 lg:px-12"
    >
      {/* Notion-style left bookmark rail (desktop) */}
      <nav
        aria-label="Project categories"
        className="group fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 lg:flex"
      >
        {/* Collapsed minimal indicator ticks */}
        <div className="flex flex-col gap-3 py-3 pl-1 pr-3">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => jumpTo(category)}
                aria-label={category}
                className="flex items-center py-0.5 text-left"
              >
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-white"
                      : "w-3 bg-white/25 group-hover:bg-white/40"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Expanded glass TOC popover on hover */}
        <div className="pointer-events-none absolute left-0 top-1/2 w-56 -translate-y-1/2 -translate-x-2 rounded-xl border border-white/10 bg-[#111113]/90 p-2 opacity-0 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100">
          <div className="px-2.5 pb-1.5 pt-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/80">
            Jump to section
          </div>
          <ul className="space-y-0.5">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              const count = projects.filter((p) => p.category === category).length;
              return (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => jumpTo(category)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] transition-colors ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-white/80 hover:bg-white/5 hover:text-neutral-100"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isActive ? "bg-white" : "bg-white/20"
                        }`}
                      />
                      <span className="truncate">{category}</span>
                    </span>
                    <span className="font-mono text-[10px] text-white/80">
                      {String(count).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className="mx-auto max-w-[1500px]">
        <header className="border-b border-white/10 pb-10 md:pb-14">
          <button
            type="button"
            onClick={onBackHome}
            className="mb-8 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
          >
            ← Back to home
          </button>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SplitReveal
              as="h1"
              text="All Projects"
              className="text-[clamp(2.6rem,6vw,5.4rem)] font-light leading-[0.95] tracking-[-0.04em] text-neutral-100"
            />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/80">
              {String(projects.length).padStart(2, "0")} total ·{" "}
              {String(projectCategories.length).padStart(2, "0")} categories
            </span>
          </div>
        </header>

        <div className="divide-y divide-white/10">
          {projectCategories.map((category, categoryIndex) => {
            const items = projects.filter((p) => p.category === category);
            return (
              <section
                key={category}
                id={categoryId(category)}
                className="scroll-mt-10 py-16 md:py-24"
              >
                <div className="mb-10 flex items-end justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-white/80">
                      {String(categoryIndex + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-[clamp(1.6rem,3vw,2.6rem)] font-light tracking-[-0.03em] text-neutral-200">
                      {category}
                    </h2>
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/80">
                    {String(items.length).padStart(2, "0")}{" "}
                    {items.length === 1 ? "project" : "projects"}
                  </span>
                </div>

                {items.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((project, index) => (
                      <Fade key={project.id} delay={index * 60}>
                        <ProjectCard
                          project={project}
                          onOpenProject={onOpenProject}
                        />
                      </Fade>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.015] px-6 py-12 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                    Projects coming soon
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
