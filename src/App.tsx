import { useEffect } from "react";
import Nav from "./components/Nav";
import ScrollProgress from "./components/ScrollProgress";
import Cursor from "./components/Cursor";
import Scene from "./components/Scene";
import Hero from "./components/Hero";
import OrbitSection from "./components/OrbitSection";
import Work from "./components/Work";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  // Section transitions: the page background subtly shifts as each section crosses mid-screen.
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      const sections = document.querySelectorAll<HTMLElement>("[data-tone]");
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) {
          document.body.style.backgroundColor = s.dataset.tone || "";
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <Cursor />
      <Scene />
      <Nav />
      <main className="relative">
        <Hero />
        <OrbitSection />
        <Work />
        <About />
        <Contact />
      </main>
    </div>
  );
}
