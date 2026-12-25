import { useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { Fade, SplitReveal } from "./Reveal";

export default function Work({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const [active, setActive] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const previous = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const move = (event: MouseEvent) => {
      target.current.x = event.clientX;
      target.current.y = event.clientY;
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
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const enter = (index: number) => {
    if (active === null) {
      current.current.x = target.current.x;
      current.current.y = target.current.y;
    }
    setActive(index);
    setLast(index);
  };

  return (
    <section id="work" data-tone="#111113" className="relative z-10 px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 md:mb-24">
          <SplitReveal
            text="Projects Done From 2023 up to now"
            className="max-w-5xl text-[clamp(2.2rem,5.4vw,5rem)] font-light leading-[1] tracking-[-0.035em] text-neutral-200"
          />
        </div>

        <ul className="border-t border-white/10" onMouseLeave={() => setActive(null)}>
          {projects.map((project, index) => {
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
                    onMouseEnter={() => enter(index)}
                    onFocus={() => enter(index)}
                    onBlur={() => setActive(null)}
                    className={`group grid grid-cols-12 items-start gap-x-6 gap-y-5 py-8 text-left transition-opacity duration-500 md:py-11 ${dim ? "opacity-30" : "opacity-100"}`}
                  >
                    <div className="col-span-2 md:col-span-1 md:pt-2">
                      {project.icon ? (
                        <img src={project.icon} alt="" className="h-10 w-10 rounded-[3px] object-cover grayscale" />
                      ) : (
                        <span className="font-mono text-[11px] text-neutral-500">+</span>
                      )}
                    </div>

                    <div className="col-span-10 md:col-span-6 lg:col-span-5 lg:pr-8">
                      <h3 className="text-[clamp(2.4rem,6.2vw,5.8rem)] font-light leading-[0.95] tracking-[-0.04em] text-neutral-100 transition-transform duration-500 ease-out group-hover:translate-x-3">
                        {project.name}
                      </h3>
                      {(project.category || project.year) && (
                        <div className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-neutral-500">
                          {[project.category, project.year].filter(Boolean).join(" · ")}
                        </div>
                      )}
                    </div>

                    <div className="project-detail-text col-span-12 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-7 lg:ml-[10px]">
                      <p className="max-w-full text-[14px] leading-relaxed text-neutral-400">{project.description}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        {project.technologies.map((technology) => (
                          <span key={technology.name} title={technology.name} className="inline-flex items-center text-neutral-400">
                            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-label={technology.name}>
                              <path d={technology.path} />
                            </svg>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-12 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-neutral-500 lg:col-span-2 lg:flex-col lg:items-end lg:gap-6">
                      <span>{project.year}</span>
                      <span className="text-lg text-neutral-300 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                    </div>
                  </div>
                </Fade>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" ref={preview} style={{ willChange: "transform" }}>
        <div
          className="h-[241px] w-[316px] overflow-hidden rounded-2xl border border-white/15 bg-[#202124] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          style={{
            opacity: active !== null ? 1 : 0,
            transform: active !== null ? "scale(1)" : "scale(0.85)",
            transition: "opacity 350ms ease, transform 450ms cubic-bezier(0.19,1,0.22,1)",
          }}
        >
          {projects[last]?.image && <img src={projects[last].image} alt="" className="h-full w-full rounded-xl object-cover" />}
        </div>
      </div>
    </section>
  );
}
