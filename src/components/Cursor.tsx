import { useEffect, useRef, useState } from "react";

type Mode = "idle" | "link" | "view" | "hint";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    let hint = false;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      setVisible(true);
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const el = t?.closest?.("[data-cursor], a, button") as HTMLElement | null;
      if (!el) {
        if (!hint) { setMode("idle"); setLabel(""); }
        return;
      }
      const c = el.dataset.cursor;
      if (c) { setMode("view"); setLabel(c); }
      else { setMode("link"); setLabel(""); }
    };
    const onHint = (e: Event) => {
      const d = (e as CustomEvent<string | null>).detail;
      hint = !!d;
      if (d) { setMode("hint"); setLabel(d); }
      else { setMode("idle"); setLabel(""); }
    };
    const leave = () => setVisible(false);
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("cursor:hint", onHint);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("cursor:hint", onHint);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!enabled) return null;

  const size = mode === "view" ? 88 : mode === "hint" ? 56 : mode === "link" ? 46 : 30;
  const filled = mode === "view";

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[100]" style={{ opacity: visible ? 1 : 0, transition: "opacity 300ms" }}>
      <div
        ref={ring}
        className="absolute left-0 top-0"
        style={{ willChange: "transform" }}
      >
        <div
          className="flex items-center justify-center rounded-full border border-white/80 transition-all duration-300 ease-out"
          style={{
            width: size,
            height: size,
            background: filled ? "rgba(255,255,255,0.96)" : "transparent",
            mixBlendMode: filled ? "normal" : "difference",
          }}
        >
          <span
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-black transition-opacity duration-200"
            style={{ opacity: label && filled ? 1 : 0 }}
          >
            {label}
          </span>
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0" style={{ willChange: "transform" }}>
        <div
          className="h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-200"
          style={{ opacity: filled ? 0 : 1, mixBlendMode: "difference" }}
        />
      </div>
    </div>
  );
}
