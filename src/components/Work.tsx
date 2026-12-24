import { useEffect, useRef, useState } from "react";
import { projects } from "../data";
import { Fade, SplitReveal } from "./Reveal";
import ProjectArt from "./ProjectArt";

export default function Work() {
  const [active, setActive] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const cur = useRef({ x: 0, y: 0 });
  const prev = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    let raf = 0;
    const move = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };
    const tick = () => {
      const c = cur.current, t = target.current, p = prev.current;
      c.x += (t.x - c.x) * 0.12;
      c.y += (t.y - c.y) * 0.12;
      const vx = Math.max(-14, Math.min(14, (c.x - p.x) * 0.6));
      p.x = c.x; p.y = c.y;
      if (preview.current) {
        preview.current.style.transform = `translate3d(${c.x + 70}px,${c.y - 130}px,0) rotate(${vx * 0.35}deg)`;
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

  const enter = (i: number) => {
    // jump to the cursor on first show so the preview doesn't fly in from the corner
    if (active === null) {
      cur.current.x = target.current.x;
      cur.current.y = target.current.y;
    }
    setActive(i);
    setLast(i);
  };

  return (
    <section id="work" data-tone="#111113" className="relative z-10 px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
              <span className="h-px w-8 bg-neutral-600" />
              02 — Work
            </div>
            <SplitReveal
              text="Selected *work*, 2023 — 2025"
              className="text-[clamp(2.2rem,5.4vw,5rem)] font-light leading-[1] tracking-[-0.035em] text-neutral-200"
            />
          </div>
          <Fade delay={200}>
            <p className="max-w-xs text-[14px] leading-relaxed text-neutral-400">
              Five projects across web platforms, applied AI and embedded systems. Hover a title to
              preview it.
            </p>
          </Fade>
        </div>

        <ul className="border-t border-white/10" onMouseLeave={() => setActive(null)}>
          {projects.map((p, i) => {
            const dim = active !== null && active !== i;
            return (
              <li key={p.title} className="border-b border-white/10">
                <Fade delay={i * 60}>
                  <a
                    href={p.href}
                    data-cursor="Open"
                    onMouseEnter={() => enter(i)}
                    onFocus={() => enter(i)}
                    onBlur={() => setActive(null)}
                    className={`group grid grid-cols-12 items-start gap-x-6 gap-y-5 py-8 transition-opacity duration-500 md:py-11 ${
                      dim ? "opacity-30" : "opacity-100"
                    }`}
                  >
                    <div className="col-span-12 overflow-hidden rounded-[2px] border border-white/10 lg:hidden">
                      <div className="aspect-[4/3] sm:aspect-[16/8]">
                        <ProjectArt kind={p.kind} />
                      </div>
                    </div>
                    <span className="col-span-2 pt-2 font-mono text-[11px] tracking-[0.2em] text-neutral-500 md:col-span-1 md:pt-4">
                      {p.index}
                    </span>
                    <div className="col-span-10 md:col-span-6 lg:col-span-5">
                      <h3 className="text-[clamp(2.4rem,6.2vw,5.8rem)] font-light leading-[0.95] tracking-[-0.04em] text-neutral-100 transition-transform duration-500 ease-out group-hover:translate-x-3">
                        {p.title}
                      </h3>
                      <div className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-neutral-500">
                        {p.category}
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-7">
                      <p className="text-[14px] leading-relaxed text-neutral-400">{p.blurb}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-12 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-neutral-500 lg:col-span-2 lg:flex-col lg:items-end lg:gap-6">
                      <span>{p.year}</span>
                      <span className="text-lg text-neutral-300 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                        ↗
                      </span>
                    </div>
                  </a>
                </Fade>
              </li>
            );
          })}
        </ul>
      </div>

      {/* cursor-following project preview (desktop) */}
      <div className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" ref={preview} style={{ willChange: "transform" }}>
        <div
          className="h-[225px] w-[300px] overflow-hidden rounded-[3px] border border-white/20 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          style={{
            opacity: active !== null ? 1 : 0,
            transform: active !== null ? "scale(1)" : "scale(0.85)",
            transition: "opacity 350ms ease, transform 450ms cubic-bezier(0.19,1,0.22,1)",
          }}
        >
          <ProjectArt kind={projects[last].kind} />
        </div>
      </div>
    </section>
  );
}
