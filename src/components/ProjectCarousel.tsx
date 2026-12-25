import { useEffect, useState } from "react";
import type { Project } from "../data";

export default function ProjectCarousel({ project }: { project: Project }) {
  const slides = project.gallery?.length ? project.gallery.slice(0, 3) : project.image ? [project.image] : [];
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(slides.length > 1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing || slides.length < 2) return;
    const started = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const nextProgress = Math.min(1, elapsed / 5000);
      setProgress(nextProgress);
      if (nextProgress >= 1) {
        setActive((current) => (current + 1) % slides.length);
        setProgress(0);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [active, playing, slides.length]);

  if (!slides.length) return null;

  const goTo = (index: number) => {
    setActive(index);
    setProgress(0);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${project.name} project preview`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") goTo((active + 1) % slides.length);
        if (event.key === "ArrowLeft") goTo((active - 1 + slides.length) % slides.length);
      }}
      className="relative aspect-[16/9] max-h-[82vh] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#202124] p-2 outline-none focus-visible:ring-2 focus-visible:ring-white/40"
    >
      {slides.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`${project.name} preview ${index + 1}`}
          className={`absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-xl object-cover transition-opacity duration-700 ease-in-out ${index === active ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"}`}
        />
      ))}

      <div className="pointer-events-none absolute inset-x-2 top-2 z-20 h-28 rounded-t-xl bg-gradient-to-b from-neutral-950/70 via-neutral-950/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-2 bottom-2 z-20 h-32 rounded-b-xl bg-gradient-to-t from-neutral-950/80 via-neutral-950/25 to-transparent" />

      <div className="pointer-events-none absolute inset-x-6 top-6 z-30 flex items-center justify-between gap-3">
        <div className="rounded-full bg-neutral-950/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-200 backdrop-blur-md">
          {project.name} — 01
        </div>
        <div className="rounded-full bg-neutral-950/75 px-3 py-1.5 font-mono text-[10px] tabular-nums tracking-[0.16em] text-neutral-300 backdrop-blur-md">
          {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5">
        <div className="flex items-center gap-2 rounded-full bg-neutral-950/75 px-3.5 py-2.5 shadow-lg backdrop-blur-md" role="tablist" aria-label="Select project image">
          {slides.map((src, index) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Show project image ${index + 1}`}
              onClick={() => goTo(index)}
              className={`relative h-1.5 shrink-0 overflow-hidden rounded-full transition-all ${index === active ? "w-9 bg-white/25" : "w-1.5 bg-stone-400/60 hover:bg-stone-200"}`}
            >
              {index === active && <span className="block h-full origin-left rounded-full bg-white" style={{ transform: `scaleX(${slides.length > 1 ? progress : 1})` }} />}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying((value) => !value)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950/75 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-neutral-900"
        >
          {playing ? "Ⅱ" : "▶"}
        </button>
      </div>

    </div>
  );
}
