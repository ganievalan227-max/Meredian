import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { ArrowNE, Rhombus } from "./icons";
import { IMG } from "../images";

interface WatchModel {
  index: string;
  refNo: string;
  name: string;
  tagline: string;
  specs: { k: string; v: string }[];
  price: string;
  img: string;
  accent: string;
}

const MODELS: WatchModel[] = [
  {
    index: "01",
    refNo: "Ref. MRD-40-GMT",
    name: "Гринвич GMT",
    tagline: "Второй часовой пояс — для тех, чей дом в трёх городах. Стрелка GMT делает полный оборот за сутки, не сбивая местного времени.",
    specs: [
      { k: "Калибр", v: "М-87 GMT, автоматик" },
      { k: "Корпус", v: "40 мм · титан Grade 5" },
      { k: "Водозащита", v: "100 метров" },
    ],
    price: "1 860 000 ₽",
    img: IMG.watchGreen,
    accent: "Изумрудный циферблат",
  },
  {
    index: "02",
    refNo: "Ref. MRD-42-CH",
    name: "Северный хронограф",
    tagline: "Колонное колесо, вертикальная муфта и пульс большого города. Хронограф, который запускается одним уверенным нажатием.",
    specs: [
      { k: "Калибр", v: "М-31, колонное колесо" },
      { k: "Корпус", v: "42 мм · сталь 904L" },
      { k: "Водозащита", v: "50 метров" },
    ],
    price: "2 340 000 ₽",
    img: IMG.watchBlack,
    accent: "Матовый чёрный циферблат",
  },
  {
    index: "03",
    refNo: "Ref. MRD-38-LN",
    name: "Лунная соната",
    tagline: "Астрономическая фаза Луны с ошибкой в один день за 122 года. Полночь на циферблате — каждый вечер.",
    specs: [
      { k: "Калибр", v: "М-12, фаза Луны" },
      { k: "Корпус", v: "38 мм · белое золото" },
      { k: "Водозащита", v: "30 метров" },
    ],
    price: "2 980 000 ₽",
    img: IMG.watchBlue,
    accent: "Полночно-синий лак",
  },
];

export default function Collection() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.idx);
            setActive(i);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );
    cardRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollToCard = (i: number) => {
    cardRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="collection" className="relative py-24 lg:py-36 scroll-mt-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky-колонка */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal className="flex items-center gap-3 mb-6">
                <Rhombus size={8} className="text-brass-400" />
                <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-brass-300">01 · Коллекция 2026</span>
              </Reveal>
              <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl leading-[1.05]">
                Три грани
              </Reveal>
              <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl leading-[1.05] mt-1">
                одного времени
              </Reveal>
              <Reveal delay={120} className="mt-6 max-w-sm">
                <p className="text-ivory-dim leading-relaxed font-light">
                  Каждая модель — отдельный калибр мануфактурной разработки и не более 200 экземпляров в год. Серийных номеров
                  хватает только на тех, кто действительно ждёт.
                </p>
              </Reveal>

              {/* живой индекс */}
              <Reveal delay={200} className="mt-10 border-t border-line pt-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-6xl text-brass-300 tabular-nums leading-none">{String(active + 1).padStart(2, "0")}</span>
                  <span className="font-mono text-sm text-steel">/ 03</span>
                </div>
                <div className="mt-4 h-px w-full bg-line relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-brass-500 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${((active + 1) / 3) * 100}%` }}
                  />
                </div>
                <ul className="mt-6 space-y-1">
                  {MODELS.map((m, i) => (
                    <li key={m.refNo}>
                      <button
                        onClick={() => scrollToCard(i)}
                        className={`group flex items-center gap-3 w-full text-left py-2 transition-colors duration-300 cursor-pointer ${
                          i === active ? "text-ivory" : "text-steel hover:text-ivory-dim"
                        }`}
                      >
                        <span className={`h-px transition-all duration-500 ${i === active ? "w-8 bg-brass-400" : "w-4 bg-line group-hover:w-6"}`} />
                        <span className="text-sm tracking-wide">{m.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          {/* Карточки */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            {MODELS.map((m, i) => (
              <Reveal
                as="article"
                key={m.refNo}
                delay={i * 80}
                className="watch-card border border-line bg-ink-800/80 grid sm:grid-cols-[5fr_6fr] overflow-hidden"
              >
                <div
                  ref={(el) => {
                    cardRefs.current[i] = el as HTMLElement;
                  }}
                  data-idx={i}
                  className="relative overflow-hidden aspect-[4/5] sm:aspect-auto sm:min-h-full bg-ink-900"
                >
                  <img src={m.img} alt={`Часы ${m.name}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-dim bg-ink-950/85 border border-line px-3 py-1.5">
                    {m.refNo}
                  </span>
                  <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-brass-300 bg-ink-950/85 border border-brass-700/50 px-3 py-1.5">
                    {m.accent}
                  </span>
                </div>
                <div className="p-7 md:p-10 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display italic text-brass-600 text-xl">{m.index}</span>
                    <ArrowNE size={22} className="card-arrow text-steel" />
                  </div>
                  <h3 className="font-display font-bold text-ivory text-3xl md:text-4xl mt-3">{m.name}</h3>
                  <p className="text-ivory-dim leading-relaxed font-light mt-4 text-[15px]">{m.tagline}</p>
                  <dl className="mt-7 border-t border-line-soft">
                    {m.specs.map((s) => (
                      <div key={s.k} className="flex items-baseline justify-between gap-4 py-2.5 border-b border-line-soft">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel">{s.k}</dt>
                        <dd className="text-sm text-ivory text-right">{s.v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto pt-8 flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">Цена мануфактуры</div>
                      <div className="font-display text-2xl text-brass-200 mt-1 tabular-nums">{m.price}</div>
                    </div>
                    <a href="#booking" className="btn-ghost text-[12px] uppercase tracking-[0.2em] font-semibold">
                      <span className="btn-ghost-line">Записаться на показ</span>
                      <ArrowNE size={15} className="btn-arrow text-brass-400" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
