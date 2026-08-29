import { useEffect, useState } from "react";
import LiveWatch from "./LiveWatch";
import Reveal from "./Reveal";
import { ArrowDown, ArrowNE, Monogram, Rhombus } from "./icons";
import { useScramble, useWorldClocks } from "../hooks";

const NAV = [
  { label: "Коллекция", href: "#collection" },
  { label: "Калибр", href: "#calibre" },
  { label: "Ателье", href: "#atelier" },
  { label: "Отзывы", href: "#voices" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${
        scrolled ? "bg-ink-950/95 border-line py-0 shadow-[0_10px_40px_rgba(0,0,0,0.45)]" : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 flex items-center justify-between h-[76px]">
        <a href="#top" className="flex items-center gap-3 group">
          <Monogram size={30} className="text-brass-400 transition-transform duration-700 group-hover:rotate-180" />
          <span className="font-display font-bold tracking-[0.28em] text-lg text-ivory">МЕРИДИАН</span>
        </a>
        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hair-link text-[13px] uppercase tracking-[0.18em] text-ivory-dim hover:text-ivory transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#booking" className="btn-brass px-5 py-2.5 text-[12px] uppercase tracking-[0.22em] font-semibold">
          <span>Записаться</span>
        </a>
      </div>
    </header>
  );
}

function WorldClocks() {
  const clocks = useWorldClocks();
  return (
    <div className="grid grid-cols-3 border border-line divide-x divide-line max-w-md bg-ink-900/60">
      {clocks.map((c) => (
        <div key={c.zone} className="px-4 md:px-5 py-3.5">
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rotate-45 ${c.daypart === "день" ? "bg-brass-400" : "bg-steel/60"}`} />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel">{c.city}</span>
          </div>
          <div className="font-display text-2xl md:text-[27px] text-ivory tabular-nums mt-1 leading-none">{c.time}</div>
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const line1 = useScramble("ВРЕМЯ", 200);
  const line2 = useScramble("ИМЕЕТ ХАРАКТЕР", 700);

  return (
    <>
      <Header />
      <section id="top" className="relative overflow-hidden">
        {/* призрачный римский индекс */}
        <div
          aria-hidden
          className="pointer-events-none select-none absolute -top-16 right-[4%] font-display font-black text-[24rem] leading-none hidden xl:block wordmark-outline opacity-60"
        >
          XII
        </div>

        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-32 lg:pt-44 pb-14 relative">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-8 items-center">
            {/* Левая колонка */}
            <div className="lg:col-span-7 relative z-10">
              <Reveal className="flex items-center gap-3 mb-7">
                <Rhombus size={8} className="text-brass-400 breathe" />
                <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.32em] text-brass-300">
                  Часовая мануфактура · Санкт-Петербург · осн. 1987
                </span>
              </Reveal>

              <h1 className="font-display font-extrabold uppercase leading-[0.95] text-ivory">
                <span className="block text-[clamp(3.4rem,9vw,7.2rem)] tracking-tight min-h-[1em]">{line1 || "\u00A0"}</span>
                <span className="block text-[clamp(2rem,5.4vw,4.3rem)] mt-3 italic font-medium text-brass-300 min-h-[1.2em]">
                  {line2 || "\u00A0"}
                </span>
              </h1>

              <Reveal delay={150} className="mt-8 max-w-xl">
                <p className="text-ivory-dim text-base md:text-lg leading-relaxed font-light">
                  Механика, собранная вручную за <span className="text-ivory font-medium">девять дней</span>. Калибр М-87 с запасом
                  хода 72 часа, женевские волны на мостах и воронёные винты — то, что не видно глазу, но чувствуется на запястье.
                </p>
              </Reveal>

              <Reveal delay={280} className="mt-9">
                <WorldClocks />
              </Reveal>

              <Reveal delay={400} className="mt-10 flex flex-wrap items-center gap-7">
                <a href="#collection" className="btn-brass px-8 py-4 text-[13px] uppercase tracking-[0.22em] font-semibold">
                  <span>Смотреть коллекцию</span>
                  <ArrowNE size={17} />
                </a>
                <a href="#calibre" className="btn-ghost text-[13px] uppercase tracking-[0.22em] font-semibold">
                  <span className="btn-ghost-line">Калибр М-87</span>
                  <ArrowNE size={16} className="btn-arrow text-brass-400" />
                </a>
              </Reveal>
            </div>

            {/* Правая колонка — живые часы */}
            <div className="lg:col-span-5 relative">
              <div className="relative max-w-[430px] mx-auto">
                <LiveWatch />
                {/* парящие шильдики */}
                <div className="float-y absolute -left-3 md:-left-10 top-14 border border-line bg-ink-900/95 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <div className="font-display text-2xl text-brass-300 leading-none">28 800</div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-steel mt-1.5">полуколебаний / час</div>
                </div>
                <div className="float-y absolute -right-2 md:-right-8 bottom-16 border border-line bg-ink-900/95 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)]" style={{ animationDelay: "-3s" }}>
                  <div className="font-display text-2xl text-brass-300 leading-none">72 часа</div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-steel mt-1.5">запас хода</div>
                </div>
              </div>
              <Reveal delay={300} className="mt-6 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-steel">
                  Калибр М-87 · показывает ваше время прямо сейчас
                </p>
              </Reveal>
            </div>
          </div>

          {/* нижняя строка героя */}
          <div className="mt-16 lg:mt-20 border-t border-line-soft pt-5 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-steel">
              <ArrowDown size={18} className="breathe text-brass-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.24em]">Листайте — коллекция ниже</span>
            </div>
            <span className="hidden md:block font-mono text-[11px] uppercase tracking-[0.24em] text-steel">
              59°56′ с.ш. · 30°18′ в.д.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
