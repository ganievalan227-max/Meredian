import Reveal from "./Reveal";
import { Rhombus } from "./icons";
import { useCountUp, useInView } from "../hooks";
import { IMG } from "../images";

/* Анимированная колёсная передача */
function GearTrain() {
  const teeth = (n: number, r: number, len: number) =>
    Array.from({ length: n }, (_, i) => (
      <rect
        key={i}
        x={-2.2}
        y={-(r + len)}
        width={4.4}
        height={len}
        fill="currentColor"
        transform={`rotate(${(360 / n) * i})`}
        rx={1}
      />
    ));

  return (
    <svg viewBox="0 0 340 150" className="w-full max-w-[360px] text-brass-500" aria-hidden>
      <g className="gear-a" transform="translate(80 75)">
        <g>{teeth(14, 44, 9)}</g>
        <circle r={44} fill="none" stroke="currentColor" strokeWidth={5} />
        <circle r={10} fill="none" stroke="currentColor" strokeWidth={3} />
        <path d="M0 -34v68M-34 0h68M-24 -24l48 48M24 -24l-48 48" stroke="currentColor" strokeWidth={2} opacity={0.55} />
      </g>
      <g className="gear-b text-steel" transform="translate(178 92)">
        <g>{teeth(11, 30, 8)}</g>
        <circle r={30} fill="none" stroke="currentColor" strokeWidth={4.5} />
        <circle r={7} fill="none" stroke="currentColor" strokeWidth={2.5} />
        <path d="M0 -22v44M-22 0h44" stroke="currentColor" strokeWidth={2} opacity={0.55} />
      </g>
      <g className="gear-c" transform="translate(262 58)" opacity={0.75}>
        <g>{teeth(9, 22, 7)}</g>
        <circle r={22} fill="none" stroke="currentColor" strokeWidth={4} />
        <circle r={5.5} fill="none" stroke="currentColor" strokeWidth={2} />
        <path d="M0 -15v30M-15 0h30" stroke="currentColor" strokeWidth={1.8} opacity={0.55} />
      </g>
      <line x1={16} y1={138} x2={324} y2={138} stroke="#222a38" strokeWidth={1.5} />
      <text x={16} y={120} fontFamily="'JetBrains Mono', monospace" fontSize={8} letterSpacing={3} fill="#5c6577">
        КОЛЁСНАЯ ПЕРЕДАЧА · ХОДОВОЕ КОЛЕСО · БАЛАНС
      </text>
    </svg>
  );
}

function Counter({ value, suffix, label, note }: { value: number; suffix?: string; label: string; note: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const n = useCountUp(value, inView, 2000);
  return (
    <div ref={ref} className="border border-line bg-ink-850 p-6 md:p-7 group hover:border-brass-700/70 transition-colors duration-500">
      <div className="font-display text-4xl md:text-[44px] text-ivory leading-none tabular-nums group-hover:text-brass-200 transition-colors duration-500">
        {n.toLocaleString("ru-RU")}
        {suffix && <span className="text-brass-400 text-2xl md:text-3xl ml-1">{suffix}</span>}
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-brass-300 mt-3">{label}</div>
      <div className="text-[13px] text-ivory-dim font-light mt-1.5 leading-snug">{note}</div>
    </div>
  );
}

const SPECS = [
  { k: "Калибр", v: "М-87, мануфактурный, автоматический" },
  { k: "Частота баланса", v: "28 800 пк/час · 4 Гц" },
  { k: "Запас хода", v: "72 часа · два завода" },
  { k: "Камни", v: "38 рубинов" },
  { k: "Подзавод", v: "Двусторонний, ротор из вольфрама" },
  { k: "Отделка", v: "Женевские волны, воронёные винты" },
  { k: "Точность", v: "−2 / +4 секунды в сутки" },
  { k: "Регулировка", v: "6 позиций, 21 день хронометража" },
];

export default function Movement() {
  return (
    <section id="calibre" className="relative py-24 lg:py-36 bg-ink-900 border-y border-line scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal className="flex items-center gap-3 mb-6">
              <Rhombus size={8} className="text-brass-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-brass-300">02 · Калибр М-87</span>
            </Reveal>
            <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl lg:text-[56px] leading-[1.04]">
              Сердце, собранное
            </Reveal>
            <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl lg:text-[56px] leading-[1.04] mt-1">
              вручную
            </Reveal>
            <Reveal delay={120} className="mt-7 max-w-xl">
              <p className="text-ivory-dim leading-relaxed font-light text-[15px] md:text-base">
                Четвёртое поколение мануфактурного калибра. 312 деталей, каждая из которых проходит через руки одного мастера —
                от первой шестерни до последнего воронёного винта. Мы не ускоряем сборку: точность не терпит спешки.
              </p>
            </Reveal>

            <Reveal delay={200} className="mt-10">
              <GearTrain />
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-4 mt-10">
              <Reveal delay={0}>
                <Counter value={312} label="деталей" note="в составе одного калибра" />
              </Reveal>
              <Reveal delay={100}>
                <Counter value={28800} label="пк / час" note="частота баланса — 4 герца" />
              </Reveal>
              <Reveal delay={200}>
                <Counter value={72} suffix="ч" label="запас хода" note="трое суток без подзавода" />
              </Reveal>
              <Reveal delay={300}>
                <Counter value={38} label="рубинов" note="камни в опорах колёсной передачи" />
              </Reveal>
            </div>
          </div>

          {/* Изображение механизма + паспорт */}
          <div className="lg:col-span-5 flex flex-col">
            <Reveal className="relative border border-line overflow-hidden group">
              <div className="overflow-hidden">
                <img
                  src={IMG.movement}
                  alt="Калибр М-87: женевские волны, золотая колёсная передача, воронёные винты"
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-dim">
                Мосты калибра М-87 · женевские волны
              </span>
            </Reveal>

            <Reveal delay={150} className="mt-8 border border-line bg-ink-850">
              <div className="px-6 py-4 border-b border-line flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-brass-300">Паспорт калибра</span>
                <span className="font-mono text-[10px] text-steel">Серия IV · 2026</span>
              </div>
              <dl>
                {SPECS.map((s, i) => (
                  <div
                    key={s.k}
                    className={`spec-row flex items-baseline justify-between gap-6 px-6 py-3.5 ${i !== SPECS.length - 1 ? "border-b border-line-soft" : ""}`}
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-steel whitespace-nowrap">{s.k}</dt>
                    <dd className="font-mono text-[13px] text-ivory text-right">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
