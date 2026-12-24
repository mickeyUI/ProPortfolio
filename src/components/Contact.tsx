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
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" data-tone="#080809" className="relative z-10 flex min-h-[100svh] flex-col px-5 pt-28 sm:px-8 md:pt-40 lg:px-12">
      <div className="mx-auto w-full max-w-[1500px] flex-1">
        <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
          <span className="h-px w-8 bg-neutral-600" />
          04 — Contact
        </div>
        <SplitReveal
          text="Let’s build something *worth keeping.*"
          className="max-w-5xl text-[clamp(2.4rem,7vw,6.8rem)] font-light leading-[0.98] tracking-[-0.04em] text-neutral-200"
        />

        <Fade delay={300} className="mt-14 md:mt-20">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">Write to me</div>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-[clamp(1.4rem,3.6vw,3.2rem)] font-light tracking-[-0.03em] text-neutral-100 underline decoration-white/20 decoration-1 underline-offset-[10px] transition-all duration-500 hover:decoration-white"
            >
              {profile.email}
            </a>
            <button
              onClick={copy}
              className="rounded-full border border-white/20 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-300 transition-colors hover:border-white/60 hover:bg-white/5"
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
        </Fade>

        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="max-w-sm text-[14px] leading-relaxed text-neutral-400">
              Open to select engineering roles, consulting and research collaborations — particularly
              where software, machine learning and hardware meet.
            </p>
          </Fade>
          <ul className="md:col-span-5 md:col-start-8">
            {profile.socials.map((s, i) => (
              <li key={s.label} className="border-t border-white/10 last:border-b">
                <Fade delay={i * 70}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-4 text-lg text-neutral-300 transition-colors hover:text-white"
                  >
                    <span className="transition-transform duration-500 group-hover:translate-x-2">{s.label}</span>
                    <span className="text-neutral-500 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white">
                      ↗
                    </span>
                  </a>
                </Fade>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="mx-auto mt-24 flex w-full max-w-[1500px] flex-col gap-4 border-t border-white/10 py-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {profile.year} {profile.name}
        </span>
        <span className="flex items-center gap-3">
          {profile.location} · <LocalTime className="text-neutral-300" />
        </span>
        <a href="#home" className="transition-colors hover:text-white">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
}
