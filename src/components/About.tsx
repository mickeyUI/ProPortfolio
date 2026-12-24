import { disciplines, profile, timeline } from "../data";
import { Fade, SplitReveal } from "./Reveal";

export default function About() {
  return (
    <section id="about" data-tone="#0e0e10" className="relative z-10 px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
          <span className="h-px w-8 bg-neutral-600" />
          03 — About
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SplitReveal
              text="Engineer first. Curious about *everything* that computes."
              className="text-[clamp(2.2rem,4.8vw,4.6rem)] font-light leading-[1.02] tracking-[-0.035em] text-neutral-200"
            />
          </div>
          <div className="space-y-6 text-[15px] leading-relaxed text-neutral-400 lg:col-span-4 lg:col-start-9 lg:pt-3">
            <Fade>
              <p>
                I’m {profile.name.split(" ")[0]}, an engineer from Addis Ababa. I studied electrical and
                computer engineering, started out soldering sensors, and drifted steadily up the stack
                — through backend systems, interfaces and, more recently, machine learning.
              </p>
            </Fade>
            <Fade delay={120}>
              <p>
                I like problems that straddle disciplines: where a model has to run on a constrained
                device, or where a clean API has to describe something messy in the physical world.
                I value clarity, measurement and a calm codebase.
              </p>
            </Fade>
          </div>
        </div>

        {/* disciplines */}
        <div className="mt-24 grid gap-px overflow-hidden border-y border-white/10 md:mt-32 md:grid-cols-3">
          {disciplines.map((d, i) => (
            <Fade key={d.title} delay={i * 100} className="group relative bg-transparent py-10 md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-white/10">
              <div className="mb-10 flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-neutral-500">
                <span>{d.no}</span>
                <span className="h-px w-10 bg-neutral-700 transition-all duration-500 group-hover:w-16 group-hover:bg-white" />
              </div>
              <h3 className="mb-4 font-serif text-[2.4rem] italic leading-none text-neutral-100">{d.title}</h3>
              <p className="mb-8 text-[14px] leading-relaxed text-neutral-400">{d.text}</p>
              <ul className="space-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                {d.items.map((it) => (
                  <li key={it} className="flex items-center gap-3">
                    <span className="h-1 w-1 rounded-full bg-neutral-500" />
                    {it}
                  </li>
                ))}
              </ul>
            </Fade>
          ))}
        </div>

        {/* timeline */}
        <div className="mt-24 grid gap-10 md:mt-32 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SplitReveal
              as="h3"
              text="Path so far"
              className="text-[clamp(1.8rem,3vw,2.8rem)] font-light tracking-[-0.03em] text-neutral-200"
            />
          </div>
          <ul className="lg:col-span-8">
            {timeline.map((t, i) => (
              <li key={t.what} className="border-t border-white/10 last:border-b">
                <Fade delay={i * 70} className="grid gap-1 py-6 md:grid-cols-12 md:gap-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 md:col-span-3 md:pt-1.5">
                    {t.when}
                  </span>
                  <span className="text-lg text-neutral-200 md:col-span-5">{t.what}</span>
                  <span className="text-[14px] text-neutral-500 md:col-span-4 md:pt-1">{t.where}</span>
                </Fade>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
