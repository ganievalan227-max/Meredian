import { useEffect, useState } from "react";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Collection from "./components/Collection";
import Movement from "./components/Movement";
import Atelier from "./components/Atelier";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

/* Латунная нить прогресса чтения */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        setP(max > 0 ? h.scrollTop / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 z-[70] h-[2px] bg-gradient-to-r from-brass-600 via-brass-400 to-brass-300 transition-[width] duration-150 ease-out"
      style={{ width: `${p * 100}%` }}
    />
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-ivory font-body">
      {/* многослойный фоновый свет */}
      <div className="ambient" aria-hidden />
      {/* зернистость плёнки */}
      <div className="noise" aria-hidden />
      <ScrollProgress />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Collection />
        <Movement />
        <Atelier />
        <Testimonials />
        <Booking />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
