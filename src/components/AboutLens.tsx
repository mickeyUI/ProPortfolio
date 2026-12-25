import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

export default function AboutLens() {
  const frame = useRef<HTMLDivElement>(null);
  const cleanImage = useRef<HTMLImageElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const target = useRef<Point>({ x: 0, y: 0 });
  const current = useRef<Point>({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const [active, setActive] = useState(false);
  const [lensSize, setLensSize] = useState(200);

  useEffect(() => {
    const updateLensSize = () => setLensSize(window.innerWidth < 640 ? 140 : 200);
    updateLensSize();
    window.addEventListener("resize", updateLensSize);
    return () => window.removeEventListener("resize", updateLensSize);
  }, []);

  useEffect(() => {
    const tick = () => {
      const next = current.current;
      const goal = target.current;
      next.x += (goal.x - next.x) * 0.22;
      next.y += (goal.y - next.y) * 0.22;

      const radius = lensSize / 2;
      if (cleanImage.current) {
        cleanImage.current.style.clipPath = active
          ? `circle(${radius}px at ${next.x}px ${next.y}px)`
          : "circle(0px at 0 0)";
        cleanImage.current.style.transformOrigin = `${next.x}px ${next.y}px`;
      }
      if (lens.current) {
        lens.current.style.transform = `translate3d(${next.x - radius}px, ${next.y - radius}px, 0)`;
      }

      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [active, lensSize]);

  const center = () => {
    const element = frame.current;
    if (!element) return;
    target.current = { x: element.clientWidth / 2, y: element.clientHeight / 2 };
  };

  const moveLens = (clientX: number, clientY: number) => {
    const element = frame.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    target.current = {
      x: Math.max(0, Math.min(bounds.width, clientX - bounds.left)),
      y: Math.max(0, Math.min(bounds.height, clientY - bounds.top)),
    };
  };

  const showLens = (event: React.PointerEvent<HTMLDivElement>) => {
    setActive(true);
    if (event.pointerType === "touch") center();
    else moveLens(event.clientX, event.clientY);
  };

  return (
    <div
      ref={frame}
      className="relative aspect-[4/5] touch-none overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-[0_30px_90px_rgba(0,0,0,.35)]"
      onPointerEnter={showLens}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") event.currentTarget.setPointerCapture(event.pointerId);
        moveLens(event.clientX, event.clientY);
      }}
      onPointerDown={showLens}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") setActive(false);
      }}
      onPointerCancel={() => setActive(false)}
      aria-label="Interactive portrait lens"
    >
      <img
        src="/about-distortion.jpeg"
        alt="Dark portrait of Mickeyas Andualem"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover grayscale contrast-[1.08]"
      />
      <img
        ref={cleanImage}
        src="/about-clean.jpeg"
        alt="Revealed portrait details"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover grayscale contrast-[1.04] [will-change:clip-path,transform]"
        style={{ transform: "scale(1.16)", clipPath: "circle(0px at 0 0)" }}
      />
      <div
        ref={lens}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 rounded-full border border-black/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,.16),0_0_22px_rgba(0,0,0,.35)] [will-change:transform] transition-opacity duration-200"
        style={{ width: lensSize, height: lensSize, opacity: active ? 1 : 0 }}
      />
    </div>
  );
}
