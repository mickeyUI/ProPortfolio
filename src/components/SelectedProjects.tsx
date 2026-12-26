import { useEffect, useRef, useState } from "react";
import { featuredProjectIds, projects } from "../data";
import { Fade, SplitReveal } from "./Reveal";

/** Displays the 4 featured projects with a floating cursor-following preview image. */
export default function SelectedProjects({
  onOpenProject,
  onViewAllProjects,
}: {
  onOpenProject: (id: string) => void;
  onViewAllProjects: () => void;
}) {
  const featured = featuredProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const [active, setActive] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const [hasPointer, setHasPointer] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const previous = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      target.current.x = event.clientX;
      target.current.y = event.clientY;
      setHasPointer((prev) => (prev ? prev : true));
    };
    const tick = () => {
      const c = current.current;
      const t = target.current;
      const p = previous.current;
      c.x += (t.x - c.x) * 0.12;
      c.y += (t.y - c.y) * 0.12;
      const velocity = Math.max(-14, Math.min(14, (c.x - p.x) * 0.6));
      p.x = c.x;
      p.y = c.y;
      if (preview.current) {
        preview.current.style.transform = `translate3d(${c.x + 70}px,${c.y - 130}px,0) rotate(${velocity * 0.35}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const enter = (index: number, point?: { x: number; y: number }) => {
    if (point) {
      target.current.x = point.x;
      target.current.y = point.y;
      if (active === null) {
        current.current.x = point.x;
        current.current.y = point.y;
        previous.current.x = point.x;
        previous.current.y = point.y;
        if (preview.current) {
          preview.current.style.transform = `translate3d(${point.x + 70}px,${point.y - 130}px,0) rotate(0deg)`;
        }
      }
      setHasPointer(true);
    } else if (active === null) {
      current.current.x = target.current.x;
      current.current.y = target.current.y;
    }
    setActive(index);
    setLast(index);
  };

  return (
    <section id="selected-projects" data-tone="#111113" className="relative z-10 px-5 pt-28 pb-14 sm:px-8 md:pt-40 md:pb-20 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 text-center md:mb-24">
          <SplitReveal
            text="Selected Projects from 2026"
            className="mx-auto max-w-5xl text-[clamp(2.2rem,5.4vw,5rem)] font-light leading-[1] tracking-[-0.035em] text-neutral-200"
          />
        </div>

        <ul className="border-t border-white/10" onMouseLeave={() => setActive(null)}>
          {featured.map((project, index) => {
            const dim = active !== null && active !== index;
            return (
              <li key={project.id} className="border-b border-white/10">
                <Fade delay={index * 60}>
                  <div
                    role="link"
                    tabIndex={0}
                    onClick={() => onOpenProject(project.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onOpenProject(project.id);
                      }
                    }}
                    onMouseEnter={(event) => enter(index, { x: event.clientX, y: event.clientY })}
                    onFocus={() => enter(index)}
                    onBlur={() => setActive(null)}
                    className={`group grid grid-cols-12 items-start gap-x-6 gap-y-5 py-8 text-left transition-opacity duration-500 md:py-11 lg:gap-x-10 ${dim ? "opacity-30" : "opacity-100"}`}
                  >
                    <div className="col-span-2 md:col-span-1 md:pt-2">
                      {project.icon ? (
                        <img src={project.icon} alt="" className="h-10 w-10 rounded-[3px] object-cover" />
                      ) : (
                        <span className="font-mono text-[11px] text-white/80">+</span>
                      )}
                    </div>

                    <div className="col-span-10 min-w-0 md:col-span-6 lg:col-span-5">
                      <h3 className="text-[clamp(1.9rem,3.8vw,3.9rem)] font-light leading-[0.98] tracking-[-0.035em] text-neutral-100 transition-transform duration-500 ease-out group-hover:translate-x-2">
                        {project.name}
                      </h3>
                    </div>

                    <div className="project-detail-text col-span-12 min-w-0 md:col-span-5 lg:col-span-5">
                      <p className="max-w-full text-[14.5px] leading-relaxed text-white/75">{project.description}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology.name}
                            title={technology.name}
                            className="inline-flex items-center opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                            style={{ color: technology.color }}
                          >
                            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-label={technology.name}>
                              <path d={technology.path} />
                            </svg>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-12 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-white/80 lg:col-span-1 lg:flex-col lg:items-end lg:gap-6">
                      <span>{project.year}</span>
                      <span className="text-lg text-white/80 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                    </div>
                  </div>
                </Fade>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex justify-center md:mt-16">
          <button
            type="button"
            onClick={onViewAllProjects}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 px-7 py-3.5 text-[13.5px] text-neutral-200 transition-colors duration-300 hover:border-white/50 hover:bg-white/5 hover:text-white"
          >
            Projects
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>

      <div className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" ref={preview} style={{ willChange: "transform" }}>
        <div
          className="h-[241px] w-[316px] overflow-hidden rounded-2xl border border-white/15 bg-[#202124] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          style={{
            opacity: active !== null && hasPointer ? 1 : 0,
            transform: active !== null && hasPointer ? "scale(1)" : "scale(0.85)",
            transition: "opacity 350ms ease, transform 450ms cubic-bezier(0.19,1,0.22,1)",
          }}
        >
          {featured[last]?.image && <img src={featured[last].image} alt="" className="h-full w-full rounded-xl object-cover" />}
        </div>
      </div>
    </section>
  );
}
