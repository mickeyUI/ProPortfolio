import { Fade, SplitReveal } from "./Reveal";
import AboutLens from "./AboutLens";

export default function About() {
  return (
    <section
      id="about"
      data-tone="#0e0e10"
      className="about-section relative z-10 overflow-hidden px-5 py-14 sm:px-8 md:py-20 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="relative mx-auto grid max-w-[1500px] items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Fade className="lg:col-span-5">
          <AboutLens />
        </Fade>

        <div className="lg:col-span-7 lg:pt-1">
          <Fade className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/80">
            <span className="h-px w-8 bg-emerald-300/70" />
            About me
          </Fade>

          <h2 className="max-w-4xl text-[clamp(1.5rem,2.8vw,9rem)] font-light leading-[1] tracking-[-0.035em] text-neutral-100">
            <SplitReveal as="span" text="I'm Mickeyas Andualem," className="" />{" "}
            <SplitReveal
              as="span"
              text="Software Engineering student at wku."
              className="about-heading-sans"
            />
          </h2>

          <div className="mt-12 space-y-12">
            <Fade delay={160}>
              <h3 className="max-w-4xl text-[clamp(0.95rem,1.4vw,1.25rem)] font-light leading-[1.45] tracking-normal text-neutral-100">
                I first discovered coding through a class project in 2020. After
                high school, I lost some momentum—but I’m back now, more
                focused, more capable, and more determined to build things that
                matter.
              </h3>
            </Fade>

            <Fade delay={260}>
              <h3 className="max-w-4xl text-[clamp(0.9rem,1.3vw,1.1rem)] font-light leading-[1.5] tracking-normal text-white/80">
                Since my junior year, I’ve taken part in regional programming
                competitions and joined INSA’s Summer Camp, where I explored
                cybersecurity, protocols, and the systems that make networks
                work. After the program, I continued the work with a separate
                team
              </h3>
            </Fade>
          </div>

          {/* Temporarily hidden More button
          <Fade delay={320} className="mt-8">
            <button
              type="button"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-white/50 hover:bg-white/5"
            >
              More
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </Fade>
          */}

          <Fade
            delay={360}
            className="mt-16 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-2"
          >
            <div>
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300">
                Projects
              </div>
              <div className="text-[clamp(2.1rem,3.5vw,3.6rem)] font-light leading-none tracking-[-0.04em] text-neutral-100">
                20
              </div>
            </div>
            <div>
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300">
                Years of experience
              </div>
              <div className="text-[clamp(2.1rem,3.5vw,3.6rem)] font-light leading-none tracking-[-0.04em] text-neutral-100">
                6
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}
