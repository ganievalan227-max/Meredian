import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks";

const C = 240; // центр циферблата

function polar(angleDeg: number, r: number): [number, number] {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
}

/* Минутная разметка */
function MinuteTrack() {
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0;
    const [x1, y1] = polar(i * 6, major ? 186 : 190);
    const [x2, y2] = polar(i * 6, major ? 174 : 184);
    ticks.push(
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={major ? "#c9a96a" : "#414c63"}
        strokeWidth={major ? 3.4 : 1}
        strokeLinecap="round"
      />,
    );
  }
  return <g>{ticks}</g>;
}

/* Накладные индексы часов */
function HourIndices() {
  const idx = [];
  for (let i = 0; i < 12; i++) {
    idx.push(
      <g key={i} transform={`rotate(${i * 30} ${C} ${C})`}>
        <rect x={C - 2.6} y={C - 172} width={5.2} height={24} fill="url(#indexGrad)" rx={1} />
        <rect x={C - 2.6} y={C - 172} width={1.4} height={24} fill="#f6edd6" opacity={0.5} rx={0.5} />
      </g>,
    );
  }
  return <g>{idx}</g>;
}

export default function LiveWatch({ className = "" }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const hourRef = useRef<SVGGElement>(null);
  const minRef = useRef<SVGGElement>(null);
  const secRef = useRef<SVGGElement>(null);
  const dateRef = useRef<SVGTextElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let interval: ReturnType<typeof setInterval>;

    const update = (smooth: boolean) => {
      const now = new Date();
      const ms = now.getMilliseconds();
      const s = now.getSeconds() + (smooth ? ms / 1000 : 0);
      const m = now.getMinutes() + s / 60;
      const h = (now.getHours() % 12) + m / 60;
      hourRef.current?.setAttribute("transform", `rotate(${h * 30} ${C} ${C})`);
      minRef.current?.setAttribute("transform", `rotate(${m * 6} ${C} ${C})`);
      secRef.current?.setAttribute("transform", `rotate(${s * 6} ${C} ${C})`);
      if (dateRef.current) dateRef.current.textContent = String(now.getDate()).padStart(2, "0");
    };

    if (reduced) {
      update(false);
      interval = setInterval(() => update(false), 1000);
    } else {
      const loop = () => {
        update(true);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, [reduced]);

  /* Параллакс за указателем */
  const onMove = (e: React.PointerEvent) => {
    if (reduced || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    wrapRef.current.style.transition = "transform 0.08s linear";
    wrapRef.current.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  };
  const onLeave = () => {
    if (!wrapRef.current) return;
    wrapRef.current.style.transition = "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)";
    wrapRef.current.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <svg viewBox="0 0 480 480" className="w-full h-auto drop-shadow-[0_40px_80px_rgba(0,0,0,0.65)]" role="img" aria-label="Механические часы МЕРИДИАН, показывают текущее время">
        <defs>
          <linearGradient id="bezelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7d6236" />
            <stop offset="0.35" stopColor="#e8d09a" />
            <stop offset="0.6" stopColor="#a9884f" />
            <stop offset="1" stopColor="#d4b57e" />
          </linearGradient>
          <radialGradient id="dialGrad" cx="0.42" cy="0.36" r="0.85">
            <stop offset="0" stopColor="#1a2334" />
            <stop offset="0.55" stopColor="#10151f" />
            <stop offset="1" stopColor="#080b11" />
          </radialGradient>
          <linearGradient id="indexGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0e2bd" />
            <stop offset="0.5" stopColor="#c9a96a" />
            <stop offset="1" stopColor="#8a6f42" />
          </linearGradient>
          <linearGradient id="handGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f4eede" />
            <stop offset="1" stopColor="#b8ae97" />
          </linearGradient>
          <radialGradient id="glowGrad" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#c9a96a" stopOpacity="0.22" />
            <stop offset="1" stopColor="#c9a96a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ореол */}
        <circle cx={C} cy={C} r={238} fill="url(#glowGrad)" />

        {/* декоративное пунктирное кольцо */}
        <circle cx={C} cy={C} r={233} fill="none" stroke="#c9a96a" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="1 9" className="gear-c" style={{ transformOrigin: "240px 240px" }} />

        {/* корпус */}
        <circle cx={C} cy={C} r={227} fill="#0d1118" stroke="#2a3345" strokeWidth="1.5" />
        <circle cx={C} cy={C} r={220} fill="none" stroke="url(#bezelGrad)" strokeWidth="13" />
        <circle cx={C} cy={C} r={212} fill="none" stroke="#060810" strokeWidth="2" />

        {/* циферблат */}
        <circle cx={C} cy={C} r={210} fill="url(#dialGrad)" />
        <circle cx={C} cy={C} r={199} fill="none" stroke="#2a3345" strokeWidth="0.8" />
        <MinuteTrack />
        <HourIndices />

        {/* надписи */}
        <text x={C} y={168} textAnchor="middle" fill="#f1eada" fontFamily="'Playfair Display', serif" fontSize="23" letterSpacing="7" fontWeight="600">
          МЕРИДИАН
        </text>
        <text x={C} y={186} textAnchor="middle" fill="#8b94a7" fontFamily="'JetBrains Mono', monospace" fontSize="8.5" letterSpacing="5">
          MANUFACTURE
        </text>
        <text x={C} y={298} textAnchor="middle" fill="#c9a96a" fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="4" fontWeight="600">
          М-87
        </text>
        <text x={C} y={316} textAnchor="middle" fill="#5c6577" fontFamily="'JetBrains Mono', monospace" fontSize="7.5" letterSpacing="3">
          АВТОМАТИК · 72 ЧАСА
        </text>

        {/* окно даты на «3 часах» */}
        <rect x={330} y={225} width={40} height={30} fill="#080b10" stroke="#8a6f42" strokeWidth="1.4" />
        <text ref={dateRef} x={350} y={246} textAnchor="middle" fill="#e3c98f" fontFamily="'JetBrains Mono', monospace" fontSize="15" fontWeight="500">
          01
        </text>

        {/* стрелки */}
        <g ref={hourRef}>
          <path d={`M ${C - 7} ${C + 22} L ${C - 4} ${C - 108} L ${C} ${C - 122} L ${C + 4} ${C - 108} L ${C + 7} ${C + 22} Z`} fill="url(#handGrad)" stroke="#0b0e14" strokeWidth="0.6" />
        </g>
        <g ref={minRef}>
          <path d={`M ${C - 5} ${C + 26} L ${C - 2.6} ${C - 158} L ${C} ${C - 172} L ${C + 2.6} ${C - 158} L ${C + 5} ${C + 26} Z`} fill="url(#handGrad)" stroke="#0b0e14" strokeWidth="0.6" />
        </g>
        <g ref={secRef}>
          <line x1={C} y1={C + 52} x2={C} y2={C - 182} stroke="#d4b57e" strokeWidth="1.7" />
          <circle cx={C} cy={C + 52} r={7.5} fill="#c9a96a" />
          <circle cx={C} cy={C - 182} r={3.2} fill="#e3c98f" />
        </g>
        <circle cx={C} cy={C} r={9} fill="url(#bezelGrad)" stroke="#0b0e14" strokeWidth="1" />
        <circle cx={C} cy={C} r={3.4} fill="#0b0e14" />

        {/* блик стекла */}
        <ellipse cx={172} cy={140} rx={128} ry={86} fill="#ffffff" opacity="0.045" transform="rotate(-28 172 140)" />
        <path d="M 90 320 A 178 178 0 0 1 66 210" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
