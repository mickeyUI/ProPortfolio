import { useEffect, useRef } from "react";
import portrait from "../assets/portrait.jpg";
import { interests, profile } from "../data";
import { Fade, SplitReveal } from "./Reveal";
import Quotes from "./Quotes";
import LocalTime from "./LocalTime";

/** Full-viewport hero section featuring identity, social cards, parallax portrait, and cycling quotes. */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const textCol = useRef<HTMLDivElement>(null);
  const portraitCol = useRef<HTMLDivElement>(null);
  const quoteCol = useRef<HTMLDivElement>(null);
  const meta = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Scroll-linked exit: headline + portrait ease out while the orbit takes over
    const onScroll = () => {
      const s = section.current;
      if (!s) return;
      const p = Math.min(
        1,
        Math.max(0, window.scrollY / (s.offsetHeight * 0.9)),
      );
      if (textCol.current) {
        textCol.current.style.opacity = String(Math.max(0, 1 - p * 1.5));
        textCol.current.style.transform = `translate3d(0,${-p * 90}px,0)`;
      }
      if (portraitCol.current) {
        portraitCol.current.style.opacity = String(Math.max(0, 1 - p * 1.25));
        portraitCol.current.style.transform = `translate3d(0,${-p * 40}px,0) scale(${1 - p * 0.12})`;
      }
      if (quoteCol.current) {
        quoteCol.current.style.opacity = String(Math.max(0, 1 - p * 1.7));
        quoteCol.current.style.transform = `translate3d(0,${-p * 60}px,0)`;
      }
      if (meta.current)
        meta.current.style.opacity = String(Math.max(0, 1 - p * 2.2));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // subtle mouse parallax on the photograph
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    let tx = 0,
      ty = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (img.current)
        img.current.style.transform = `scale(1.07) translate3d(${cx * -9}px,${cy * -7}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    if (fine) {
      window.addEventListener("mousemove", onMove);
      raf = requestAnimationFrame(tick);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      ref={section}
      data-tone="#0c0c0d"
      className="relative z-10 flex min-h-[100svh] flex-col px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
        {/* ── Text ── */}
        <div ref={textCol} className="will-change-transform lg:col-span-5">
          <Fade
            delay={100}
            className="mb-5 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for Work
          </Fade>
          <SplitReveal
            as="h1"
            delay={220}
            step={90}
            text="Mickeyas *Andualem*"
            className="text-[clamp(2.9rem,5.4vw,5.4rem)] font-light leading-[0.96] tracking-[-0.04em] text-neutral-100"
          />
          <Fade delay={550} className="mt-5 space-y-1.5">
            <p className="text-[1.1rem] font-light tracking-[-0.01em] text-neutral-200 sm:text-[1.25rem]">
              Full-Stack Developer
            </p>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-neutral-400">
              3rd Year Software Engineering Student at WKU
            </p>
          </Fade>
          <Fade delay={780} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-medium text-black transition-colors duration-300 hover:bg-neutral-300"
            >
              Selected work
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-[13px] text-neutral-200 transition-colors duration-300 hover:border-white/50 hover:bg-white/5"
            >
              Get in touch
            </a>
          </Fade>
          <Fade delay={950} className="mt-9 grid max-w-md grid-cols-2 gap-2.5">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-3.5 py-2.5 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 shrink-0 fill-neutral-300 transition-colors duration-300 group-hover:fill-white"
                  aria-hidden="true"
                >
                  <path d={s.path} />
                </svg>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-medium leading-tight text-neutral-200 group-hover:text-white">
                    {s.label}
                  </div>
                  <div className="truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-neutral-500">
                    {s.sub}
                  </div>
                </div>
                <span className="text-[11px] text-neutral-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white">
                  ↗
                </span>
              </a>
            ))}
          </Fade>
        </div>

        {/* ── Portrait ── */}
        <div ref={portraitCol} className="will-change-transform lg:col-span-4">
          <Fade
            delay={400}
            className="relative mx-auto w-full max-w-[460px] lg:max-w-none"
          >
            <div className="grain relative aspect-[4/5] overflow-hidden rounded-[2px] bg-neutral-900">
              <img
                ref={img}
                src={portrait}
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full object-cover grayscale contrast-[1.05]"
                style={{ transform: "scale(1.07)" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300">
                <span>Fig. 01 — Portrait</span>
                <span>{profile.coords}</span>
              </div>
            </div>
            {/* crop marks */}
            <span className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l border-t border-white/40" />
            <span className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 border-r border-t border-white/40" />
            <span className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-white/40" />
            <span className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-white/40" />
          </Fade>
        </div>

        {/* ── Quotes ── */}
        <div
          ref={quoteCol}
          className="will-change-transform lg:col-span-3 lg:self-end lg:pb-6"
        >
          <Quotes />
        </div>
      </div>

      {/* ── Metadata strip ── */}
      <div
        ref={meta}
        className="mx-auto mt-12 grid w-full max-w-[1500px] grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-500 md:grid-cols-4"
      >
        <div>
          <div className="mb-1.5 text-neutral-600">Based in</div>
          <div className="text-neutral-300">{profile.location}</div>
        </div>
        <div>
          <div className="mb-1.5 text-neutral-600">Local time</div>
          <LocalTime className="text-neutral-300" />
        </div>
        <div>
          <div className="mb-1.5 text-neutral-600">Interests</div>
          <div className="text-neutral-300">{interests.join(" · ")}</div>
        </div>
        <div className="flex items-end justify-between md:justify-end md:gap-4">
          <span>Scroll</span>
          <span className="relative block h-8 w-px overflow-hidden bg-white/15">
            <span
              className="absolute inset-x-0 top-0 block h-full bg-white"
              style={{
                animation: "scroll-hint 2s cubic-bezier(.6,0,.2,1) infinite",
              }}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
