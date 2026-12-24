import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Words wrapped in *asterisks* are rendered in italic serif. */
export function SplitReveal({
  text,
  as = "h2",
  className = "",
  delay = 0,
  step = 55,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  step?: number;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.25);
  const Tag = as as ElementType;
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={`${className} ${inView ? "is-in" : ""}`} aria-label={text.replace(/\*/g, "")}>
      {words.map((w, i) => {
        const italic = w.startsWith("*") || w.endsWith("*") || (w.includes("*") && w.split("*").length > 2);
        const clean = w.replace(/\*/g, "");
        return (
          <span key={i} aria-hidden className="reveal-mask">
            <span
              className={`reveal-word ${italic ? "font-serif italic text-white" : ""}`}
              style={{ transitionDelay: `${delay + i * step}ms` }}
            >
              {clean}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

export function Fade({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref}
      className={`fade-up ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
