import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 24) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

/* Шестерня */
export function GearIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
      <circle cx="12" cy="12" r="7.4" strokeDasharray="2.4 3.2" />
    </svg>
  );
}

/* Баланс-колесо */
export function BalanceIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <circle cx="12" cy="12" r="8.2" />
      <circle cx="12" cy="12" r="1.4" />
      <path d="M12 3.8v6.8M12 13.4v6.8M3.8 12h6.8M13.4 12h6.8" />
      <path d="M6.2 6.2l4.4 4.4M13.4 13.4l4.4 4.4" />
    </svg>
  );
}

/* Заводная коронка */
export function CrownIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <rect x="8.2" y="4.5" width="7.6" height="15" />
      <path d="M8.2 7.5h7.6M8.2 10.5h7.6M8.2 13.5h7.6M8.2 16.5h7.6" />
      <path d="M6 9v6M18 9v6" />
    </svg>
  );
}

/* Сапфировое стекло */
export function SapphireIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 3l7 5.2-2.7 11.3H7.7L5 8.2 12 3z" />
      <path d="M12 3l-2.4 5.2L12 19.5l2.4-11.3L12 3z" />
      <path d="M5 8.2h14" />
    </svg>
  );
}

/* Водозащита */
export function WaterIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 3.5s6 6.4 6 10.7a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5z" />
      <path d="M9.2 14.2a2.9 2.9 0 0 0 2.6 3" />
    </svg>
  );
}

/* Луна */
export function MoonIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z" />
      <path d="M16.5 5.5h.01M19 8.5h.01M17.5 3.5h.01" strokeWidth="2" />
    </svg>
  );
}

/* Глобус / GMT */
export function GlobeIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <circle cx="12" cy="12" r="8.4" />
      <ellipse cx="12" cy="12" rx="3.6" ry="8.4" />
      <path d="M3.8 9.4h16.4M3.8 14.6h16.4" />
    </svg>
  );
}

/* Рубиновый камень */
export function JewelIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M7 4h10l4 5.5L12 20.5 3 9.5 7 4z" />
      <path d="M3 9.5h18M12 20.5L8.8 9.5 12 4l3.2 5.5L12 20.5z" />
    </svg>
  );
}

/* Стрелка северо-восток */
export function ArrowNE({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M6.5 17.5L17.5 6.5M9 6.5h8.5V15" />
    </svg>
  );
}

/* Стрелка вниз */
export function ArrowDown({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 4.5v15M6 13.5l6 6 6-6" />
    </svg>
  );
}

/* Логотип-монограмма: меридиан в круге */
export function Monogram({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <circle cx="12" cy="12" r="9.2" />
      <ellipse cx="12" cy="12" rx="4" ry="9.2" />
      <path d="M12 2.8v18.4" strokeDasharray="1.5 2.4" />
      <path d="M3.6 9h16.8M3.6 15h16.8" opacity="0.55" />
    </svg>
  );
}

/* Пружина */
export function SpringIcon({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 12m-1.2 0a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0" />
      <path d="M12 8.4a3.6 3.6 0 0 1 3.6 3.6 3.6 3.6 0 0 1-3.6 3.6 5.4 5.4 0 0 1-5.4-5.4 5.4 5.4 0 0 1 5.4-5.4 7.2 7.2 0 0 1 7.2 7.2" />
      <path d="M4.2 12a7.8 7.8 0 0 1 7.8-7.8" opacity="0.5" />
    </svg>
  );
}

/* Ромб-разделитель */
export function Rhombus({ size, ...p }: P) {
  return (
    <svg width={size ?? 10} height={size ?? 10} viewBox="0 0 10 10" fill="currentColor" {...p}>
      <path d="M5 0L10 5L5 10L0 5Z" />
    </svg>
  );
}
