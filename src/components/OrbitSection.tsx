import { tech } from "../data";
import { SplitReveal } from "./Reveal";

/** A tall scroll track with a pinned stage. The WebGL orbit (Scene) reads this section's position. */
export default function OrbitSection() {
  return (
    <section id="stack" data-tone="#090909" className="relative z-10 h-[250vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          className="mx-auto flex h-full max-w-[1500px] flex-col justify-between px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pt-32"
          style={{ opacity: "var(--orbit)" }}
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                <span className="h-px w-8 bg-neutral-600" />
                01 — Stack
              </div>
              <SplitReveal
                text="Tools I *think* with."
                className="text-[clamp(2rem,4.4vw,4.2rem)] font-light leading-[1.02] tracking-[-0.035em] text-neutral-200"
              />
            </div>
            <div className="hidden text-right font-mono text-[10.5px] uppercase tracking-[0.2em] text-neutral-500 md:block">
              {String(tech.length).padStart(2, "0")} technologies
              <br />
              in daily use
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <p className="max-w-sm text-[14px] leading-relaxed text-neutral-400">
              A deliberately small toolbox — chosen for longevity, type-safety and the ability to
              reach from a browser tab all the way down to a microcontroller.
            </p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-neutral-500">
              Hover a mark to reveal its name
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
