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
          <div>
            <SplitReveal
              text="My Stack"
              className="text-[clamp(2rem,4.4vw,4.2rem)] font-light leading-[1.02] tracking-[-0.035em] text-neutral-200"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
