import { useState } from "react";
import { profile } from "../data";
import { Fade, SplitReveal } from "./Reveal";
import LocalTime from "./LocalTime";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      data-tone="#080809"
      className="contact-section relative z-10 flex min-h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-28 sm:px-8 md:pt-40 lg:px-12"
    >
      <div className="pointer-events-none absolute -right-40 top-28 h-[34rem] w-[34rem] rounded-full bg-emerald-300/[0.06] blur-3xl" />
      <div className="relative mx-auto w-full max-w-[1500px] flex-1">
        <Fade className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
          <span className="h-px w-8 bg-emerald-300/70" />
          Start a conversation
        </Fade>

        <SplitReveal
          text="Let’s build something *worth keeping.*"
          className="max-w-5xl text-[clamp(2rem,4vw,4.2rem)] font-light leading-[1] tracking-[-0.03em] text-neutral-200"
        />

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-8">
          <Fade className="md:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
              <div className="mb-10 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                <span className="text-emerald-300">Write to me</span>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="block break-all text-[clamp(1.45rem,3.3vw,3.5rem)] font-light leading-tight tracking-[-0.035em] text-neutral-100 transition-colors hover:text-emerald-200"
              >
                {profile.email}
              </a>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70"
                  aria-live="polite"
                >
                  {copied
                    ? "Email copied to clipboard"
                    : "Available for thoughtful collaborations"}
                </span>
                <button
                  type="button"
                  onClick={copy}
                  className="rounded-full border border-white/20 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  {copied ? "Copied ✓" : "Copy email"}
                </button>
              </div>
            </div>
          </Fade>

          <Fade delay={120} className="md:col-span-5">
            <div className="grid h-full grid-cols-2 gap-3">
              {profile.socials.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`group flex min-h-32 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.06] ${social.label === "OraCoder" ? "row-span-2" : ""}`}
                >
                  <div className="flex items-start justify-between">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-neutral-300 transition-colors group-hover:fill-emerald-200"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                    <span className="font-mono text-[10px] text-neutral-600">
                      0{index + 1}
                    </span>
                  </div>
                  <div>
                    <div className="text-[14px] font-medium tracking-[0.03em] text-neutral-200 group-hover:text-white">
                      {social.label}
                    </div>
                    <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
                      {social.sub}
                    </div>
                    {social.label === "OraCoder" && (
                      <p className="mt-5 max-w-[18rem] text-[13px] leading-relaxed text-neutral-400">
                        I post relevant tech content and projects for review.
                        Join to be part of the journey.
                      </p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </Fade>
        </div>
      </div>

      <footer className="relative mx-auto mt-20 flex w-full max-w-[1500px] flex-col gap-4 border-t border-white/10 py-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {profile.year} {profile.name}
        </span>
        <span>
          <LocalTime className="text-neutral-300" />
        </span>
        <a href="#home" className="transition-colors hover:text-white">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
