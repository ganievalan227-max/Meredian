import Reveal from "./Reveal";
import { Rhombus } from "./icons";

const QUOTES = [
  {
    text: "За четыре месяца ношения «Гринвич» ушёл ровно на ноль секунд. Я перестал сверять его с атомными часами — теперь сверяю атомные часы с ним.",
    name: "Артём Савельев",
    role: "коллекционер · 27 механизмов в собрании",
    cls: "lg:col-span-7",
  },
  {
    text: "Пересекла четырнадцать часовых поясов за месяц. GMT-стрелка — единственное, что ни разу не потребовало объяснений в аэропорту.",
    name: "Мария Лебедева",
    role: "командир Airbus A350",
    cls: "lg:col-span-5 lg:mt-20",
  },
  {
    text: "Отделка мостов — уровень, который ожидаешь увидеть в Женеве, а находишь в Петербурге. Воронёные винты под лупой идеальны.",
    name: "Журнал «Хронос»",
    role: "обзор калибра М-87 · № 4, 2026",
    cls: "lg:col-span-8 lg:col-start-4",
  },
];

export default function Testimonials() {
  return (
    <section id="voices" className="relative py-24 lg:py-36 bg-ink-900 border-y border-line scroll-mt-20 overflow-hidden">
      {/* фоновые кавычки */}
      <div aria-hidden className="pointer-events-none select-none absolute -top-16 left-[4%] font-display text-[26rem] leading-none text-ink-800 opacity-80">
        «
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 relative">
        <Reveal className="flex items-center gap-3 mb-14">
          <Rhombus size={8} className="text-brass-400" />
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-brass-300">04 · Слово владельцев</span>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {QUOTES.map((q, i) => (
            <Reveal
              as="blockquote"
              key={q.name}
              delay={i * 120}
              className={`${q.cls} group border-l-2 border-brass-700 pl-7 md:pl-9 py-2 hover:border-brass-400 transition-all duration-500 hover:pl-10 md:hover:pl-12`}
            >
              <p className="font-display text-ivory text-xl md:text-2xl lg:text-[27px] leading-snug font-medium italic">
                {q.text}
              </p>
              <footer className="mt-6 flex items-center gap-4">
                <span className="h-px w-10 bg-brass-500 group-hover:w-16 transition-all duration-500" />
                <div>
                  <div className="text-ivory font-semibold tracking-wide text-sm">{q.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel mt-1">{q.role}</div>
                </div>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
