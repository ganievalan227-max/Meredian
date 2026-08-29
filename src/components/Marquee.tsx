import { Rhombus } from "./icons";

const ITEMS = [
  "Запас хода 72 часа",
  "28 800 полуколебаний в час",
  "Хронометрическая точность",
  "Сапфировое стекло",
  "Водозащита 100 метров",
  "Женевские волны",
  "Воронёные винты",
  "Ручная сборка · 9 дней",
];

export default function Marquee() {
  const row = (ariaHidden: boolean) => (
    <div className="flex items-center shrink-0" aria-hidden={ariaHidden}>
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-8 md:px-12 py-5 font-mono text-[11px] md:text-xs uppercase tracking-[0.3em] text-ivory-dim whitespace-nowrap">
            {item}
          </span>
          <Rhombus size={7} className="text-brass-500 shrink-0" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative border-y border-line bg-ink-900 overflow-hidden">
      <div className="marquee-track" style={{ "--speed": "42s" } as React.CSSProperties}>
        {row(false)}
        {row(true)}
      </div>
      {/* затемнение краёв */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-ink-950 to-transparent" />
    </div>
  );
}
