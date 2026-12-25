import { useEffect, useState } from "react";
import { quotes } from "../data";

const HOLD = 7000;
const FADE = 750;

export default function Quotes() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"pre" | "in" | "out">("pre");

  useEffect(() => {
    // initial fade-in
    const t = setTimeout(() => setPhase("in"), 1400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "in") return;
    const hold = setTimeout(() => setPhase("out"), HOLD);
    return () => clearTimeout(hold);
  }, [phase, i]);

  useEffect(() => {
    if (phase !== "out") return;
    const swap = setTimeout(() => {
      setI((n) => (n + 1) % quotes.length);
      setPhase("pre");
      // allow the new text to mount at opacity 0, then fade in
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase("in")));
    }, FADE);
    return () => clearTimeout(swap);
  }, [phase]);

  const q = quotes[i];

  return (
    <figure className="relative">
      <div className="min-h-[190px] sm:min-h-[170px] lg:min-h-[260px]">
        <div className={`quote-swap ${phase}`}>
          <blockquote className="font-serif text-[1.2rem] leading-[1.3] text-neutral-100 sm:text-[1.1rem] lg:text-[1.10rem] xl:text-[1.65rem]">
            <span className="mr-1 text-neutral-500">“</span>
            {q.text}
            <span className="ml-0.5 text-neutral-500">”</span>
          </blockquote>
          <figcaption className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
            — {q.author}
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
