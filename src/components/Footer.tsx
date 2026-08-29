import { ArrowDown, Monogram } from "./icons";

const NAV = [
  { label: "Коллекция", href: "#collection" },
  { label: "Калибр М-87", href: "#calibre" },
  { label: "Ателье", href: "#atelier" },
  { label: "Отзывы", href: "#voices" },
  { label: "Запись на показ", href: "#booking" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink-900 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-16 pb-8">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram size={28} className="text-brass-400" />
              <span className="font-display font-bold tracking-[0.28em] text-ivory">МЕРИДИАН</span>
            </div>
            <p className="text-ivory-dim font-light text-sm leading-relaxed mt-5 max-w-sm">
              Часовая мануфактура полного цикла: от эскиза шестерни до персональной гравировки. Четырнадцать мастеров, не более
              двухсот экземпляров в год.
            </p>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel mt-6">
              59°56′ с.ш. · 30°18′ в.д.
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-400 mb-5">Навигация</div>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hair-link text-sm text-ivory-dim hover:text-ivory transition-colors">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-brass-400 mb-5">Мануфактура</div>
            <ul className="space-y-3 text-sm text-ivory-dim">
              <li>Москва, Столешников переулок, 7</li>
              <li>Ежедневно · 10:00 — 21:00</li>
              <li>
                <a href="tel:+74951208787" className="hair-link text-ivory">+7 495 120-87-87</a>
              </li>
              <li>
                <a href="mailto:atelier@meridian.watch" className="hair-link text-ivory">atelier@meridian.watch</a>
              </li>
            </ul>
          </div>
        </div>

        {/* гигантский словознак */}
        <div className="select-none pointer-events-none leading-none text-center -mb-4 md:-mb-8">
          <div className="wordmark-outline font-display font-black uppercase whitespace-nowrap text-[17.5vw] lg:text-[13.5rem] tracking-tight">
            Меридиан
          </div>
        </div>

        <div className="border-t border-line mt-8 pt-6 flex flex-wrap items-center justify-between gap-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
            © 2026 Мануфактура «Меридиан» · Механика, собранная вручную
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-ghost group text-[11px] uppercase tracking-[0.22em] font-semibold cursor-pointer"
            aria-label="Вернуться наверх"
          >
            <span className="btn-ghost-line">Наверх</span>
            <ArrowDown size={15} className="btn-arrow rotate-180 text-brass-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
