import { useCallback, useEffect, useRef, useState } from "react";

/* Предпочтение reduced-motion */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* Появление при скролле (IntersectionObserver) */
export function useInView<T extends HTMLElement>(threshold = 0.18, once = true) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            if (once) obs.unobserve(e.target);
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, once]);
  return { ref, inView };
}

/* Анимированный счётчик до целевого значения */
export function useCountUp(target: number, active: boolean, duration = 1800): number {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);
  const rafRef = useRef(0);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setValue(target);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(target * eased));
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, active, duration, reduced]);
  return value;
}

/* Эффект «дешифровки» текста */
const GLYPHS = "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ◆—/·";

export function useScramble(text: string, delay = 0, speed = 34): string {
  const reduced = usePrefersReducedMotion();
  const [out, setOut] = useState(reduced ? text : "");
  const frame = useRef(0);
  useEffect(() => {
    if (reduced) {
      setOut(text);
      return;
    }
    let interval: ReturnType<typeof setInterval>;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        frame.current += 1;
        const progress = frame.current * 2.1;
        const res = text
          .split("")
          .map((ch, i) => {
            if (ch === " " || ch === "\n") return ch;
            if (i < progress) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");
        setOut(res);
        if (progress >= text.length) {
          clearInterval(interval);
          setOut(text);
        }
      }, speed);
    }, delay);
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, speed, reduced]);
  return out;
}

/* Живое время в нескольких часовых поясах */
export interface CityClock {
  city: string;
  zone: string;
  time: string;
  daypart: string;
}

const fmt = (zone: string) =>
  new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: zone,
    hour12: false,
  });

export function useWorldClocks(): CityClock[] {
  const build = useCallback((): CityClock[] => {
    const now = new Date();
    const mk = (city: string, zone: string): CityClock => {
      const h = Number(new Intl.DateTimeFormat("ru-RU", { hour: "numeric", timeZone: zone, hour12: false }).format(now));
      return { city, zone, time: fmt(zone).format(now), daypart: h >= 6 && h < 18 ? "день" : "ночь" };
    };
    return [mk("Москва", "Europe/Moscow"), mk("Женева", "Europe/Zurich"), mk("Токио", "Asia/Tokyo")];
  }, []);
  const [clocks, setClocks] = useState<CityClock[]>(build);
  useEffect(() => {
    const id = setInterval(() => setClocks(build()), 1000);
    return () => clearInterval(id);
  }, [build]);
  return clocks;
}
