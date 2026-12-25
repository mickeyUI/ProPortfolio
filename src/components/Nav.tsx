import { useEffect, useState } from "react";
import { profile } from "../data";

const links = [
  { id: "home", label: "Home" },
  { id: "work", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), 200);
    const onScroll = () => {
      const mid = window.innerHeight * 0.4;
      let cur = "home";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = l.id;
      }
      // the stack section belongs to "home"
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(-16px)",
        transition: "opacity 900ms ease, transform 900ms cubic-bezier(0.19,1,0.22,1)",
      }}
    >
      <nav className="flex w-full max-w-[460px] items-center justify-between gap-2 rounded-full border border-white/15 bg-white/[0.05] py-1.5 pl-1.5 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:w-auto sm:max-w-none sm:gap-6 sm:pr-3">
        <a
          href="#home"
          aria-label={profile.name}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] font-serif text-[17px] italic leading-none text-white"
        >
          {profile.monogram}
        </a>
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`relative block rounded-full px-2.5 py-2 text-[12px] tracking-wide transition-colors duration-300 sm:px-4 sm:text-[13px] ${
                  active === l.id ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
