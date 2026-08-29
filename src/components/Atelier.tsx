import Reveal from "./Reveal";
import { Rhombus } from "./icons";
import { IMG } from "../images";

const STEPS = [
  {
    n: "01",
    title: "Ручная сборка",
    text: "Один мастер ведёт калибр от первой шестерни до баланса. Девять дней, 312 деталей, ни одного конвейера.",
  },
  {
    n: "02",
    title: "Регулировка в 6 позициях",
    text: "Баланс выставляется в шести положениях — от «циферблатом вверх» до «коронкой вниз». Отклонение — доли секунды.",
  },
  {
    n: "03",
    title: "Хронометраж 21 день",
    text: "Три недели непрерывных замеров в собственной обсерватории точности. В серию идут механизмы −2/+4 с в сутки.",
  },
  {
    n: "04",
    title: "Личная гравировка",
    text: "На роторе гравируется номер экземпляра и инициалы мастера. Внутри корпуса — место для вашей надписи.",
  },
];

const MATERIALS = [
  {
    name: "Титан Grade 5",
    use: "корпуса и браслеты",
    desc: "Вдвое легче стали и нечувствителен к солёной воде. Матовая сатинированная поверхность не ловит бликов.",
  },
  {
    name: "Сапфир 2000 HV",
    use: "стёкла и задние крышки",
    desc: "Царапается только алмазом. Двойное антибликовое покрытие с внутренней стороны.",
  },
  {
    name: "Кожа аллигатора",
    use: "ремешки ручной прошивки",
    desc: "Миссисипский аллигатор, седельный шов в две иглы. Подкладка — телячья кожа, не боящаяся влаги.",
  },
];

const TIMELINE = [
  { year: "1987", text: "Основание мастерской на Васильевском острове" },
  { year: "1994", text: "Первый собственный калибр М-01" },
  { year: "2008", text: "Турбийон «Полночь» — 12 экземпляров" },
  { year: "2016", text: "Коллекция «Гринвич» и калибр GMT" },
  { year: "2026", text: "Калибр М-87, четвёртое поколение" },
];

function CornerFrame() {
  return (
    <>
      <span className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-brass-500 z-10" />
      <span className="absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 border-brass-500 z-10" />
      <span className="absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 border-brass-500 z-10" />
      <span className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-brass-500 z-10" />
    </>
  );
}

export default function Atelier() {
  return (
    <section id="atelier" className="relative py-24 lg:py-36 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Фото ателье */}
          <div className="lg:col-span-6">
            <Reveal className="relative">
              <CornerFrame />
              <div className="relative overflow-hidden group border border-line">
                <img
                  src={IMG.atelier}
                  alt="Часовой мастер собирает механизм пинцетом под лампой"
                  loading="lazy"
                  className="w-full aspect-[3/2] lg:aspect-[4/3] object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="font-display text-2xl text-ivory">Мастерская № 3</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-dim mt-1">Васильевский остров · 07:40 утра</div>
                  </div>
                  <span className="breathe w-2 h-2 rounded-full bg-brass-400 shrink-0 mb-2" />
                </div>
              </div>
            </Reveal>

            {/* плашка-факт */}
            <Reveal delay={180} className="mt-6 grid grid-cols-2 gap-4">
              <div className="border border-line bg-ink-850 px-5 py-4 hover:border-brass-700/70 transition-colors duration-500">
                <div className="font-display text-3xl text-brass-300">1 : 1</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel mt-1.5">мастер — калибр</div>
              </div>
              <div className="border border-line bg-ink-850 px-5 py-4 hover:border-brass-700/70 transition-colors duration-500">
                <div className="font-display text-3xl text-brass-300">≤ 200</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel mt-1.5">экземпляров в год</div>
              </div>
            </Reveal>
          </div>

          {/* Текст и этапы */}
          <div className="lg:col-span-6">
            <Reveal className="flex items-center gap-3 mb-6">
              <Rhombus size={8} className="text-brass-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-brass-300">03 · Ателье</span>
            </Reveal>
            <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl leading-[1.05]">
              Девять дней
            </Reveal>
            <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl leading-[1.05] mt-1">
              на один механизм
            </Reveal>
            <Reveal delay={120} className="mt-6 max-w-xl">
              <p className="text-ivory-dim leading-relaxed font-light text-[15px] md:text-base">
                В ателье четырнадцать мастеров, и каждый отвечает только за свои калибры. Здесь нет сменных заданий и норм
                выработки — есть порядок операций, отработанный четырьмя поколениями.
              </p>
            </Reveal>

            <div className="mt-9 border-t border-line">
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i * 90} className="spec-row group border-b border-line py-5 flex gap-6">
                  <span className="font-display italic text-brass-500 text-lg w-9 shrink-0 group-hover:text-brass-300 transition-colors">{s.n}</span>
                  <div>
                    <h3 className="font-semibold text-ivory text-lg tracking-wide group-hover:text-brass-200 transition-colors duration-300">{s.title}</h3>
                    <p className="text-ivory-dim text-sm font-light leading-relaxed mt-1.5 max-w-lg">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Материалы */}
        <div className="mt-24 lg:mt-32">
          <Reveal className="flex items-baseline justify-between gap-6 flex-wrap mb-8">
            <h3 className="font-display font-bold text-ivory text-3xl md:text-4xl">Материалы</h3>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-steel">наведите — подробности</span>
          </Reveal>
          <div className="border-t border-line">
            {MATERIALS.map((m, i) => (
              <Reveal
                key={m.name}
                delay={i * 80}
                className="group border-b border-line py-6 md:py-7 grid md:grid-cols-12 gap-3 md:gap-8 items-baseline cursor-default transition-all duration-500 hover:bg-ink-900 hover:px-5"
              >
                <div className="md:col-span-5 font-display font-semibold text-ivory text-2xl md:text-3xl group-hover:text-brass-200 transition-colors duration-400">
                  {m.name}
                </div>
                <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brass-400">{m.use}</div>
                <div className="md:col-span-4 text-sm text-ivory-dim font-light leading-relaxed md:opacity-45 md:group-hover:opacity-100 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-500">
                  {m.desc}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Хроника */}
        <div className="mt-24 lg:mt-28">
          <Reveal className="flex items-center gap-3 mb-10">
            <Rhombus size={8} className="text-brass-400" />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-brass-300">Хроника мануфактуры</span>
          </Reveal>
          <div className="relative border-t border-line grid sm:grid-cols-2 lg:grid-cols-5 gap-y-10">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 110} className="group relative pt-7 pr-6">
                <span className="absolute -top-[5px] left-0 w-[9px] h-[9px] rotate-45 bg-ink-950 border border-brass-500 group-hover:bg-brass-400 transition-colors duration-300" />
                <div className="font-display text-3xl text-brass-300 tabular-nums">{t.year}</div>
                <p className="text-sm text-ivory-dim font-light leading-relaxed mt-2">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
