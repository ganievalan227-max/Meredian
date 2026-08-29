import { useState } from "react";
import type { FormEvent } from "react";
import Reveal from "./Reveal";
import { ArrowNE, BalanceIcon, Rhombus } from "./icons";

const MODELS = ["Гринвич GMT — Ref. MRD-40-GMT", "Северный хронограф — Ref. MRD-42-CH", "Лунная соната — Ref. MRD-38-LN", "Пока не выбрал(а) — покажите всё"];

interface FormState {
  name: string;
  phone: string;
  model: string;
  date: string;
  comment: string;
}

const EMPTY: FormState = { name: "", phone: "", model: MODELS[3], date: "", comment: "" };

export default function Booking() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);
  const [touchedSubmit, setTouchedSubmit] = useState(false);

  const set = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (f: FormState) => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (f.name.trim().length < 2) e.name = "Назовите имя — минимум 2 символа";
    if (!/^[\d\s()+\-]{7,18}$/.test(f.phone.trim())) e.phone = "Телефон в формате +7 900 000-00-00";
    if (f.date) {
      const d = new Date(f.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (d < today) e.date = "Дата уже в прошлом — время, увы, однонаправленно";
    }
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    setTouchedSubmit(true);
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  return (
    <section id="booking" className="relative py-24 lg:py-36 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Левая колонка */}
          <div className="lg:col-span-6">
            <Reveal className="flex items-center gap-3 mb-6">
              <Rhombus size={8} className="text-brass-400" />
              <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-brass-300">05 · Приватный показ</span>
            </Reveal>
            <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl lg:text-[56px] leading-[1.04]">
              Примерьте
            </Reveal>
            <Reveal variant="mask" as="h2" className="font-display font-bold text-ivory text-4xl md:text-5xl lg:text-[56px] leading-[1.04] mt-1">
              время на запястье
            </Reveal>
            <Reveal delay={130} className="mt-7 max-w-lg">
              <p className="text-ivory-dim leading-relaxed font-light text-[15px] md:text-base">
                Показ проходит в отдельном кабинете мануфактуры: лупа 10×, перчатки, открытый механизм и столько времени,
                сколько нужно. Никаких витрин между вами и часами.
              </p>
            </Reveal>

            <Reveal delay={220} className="mt-10 border-t border-line divide-y divide-line-soft">
              {[
                { k: "Адрес", v: "Москва, Столешников переулок, 7" },
                { k: "Часы", v: "Ежедневно · 10:00 — 21:00" },
                { k: "Телефон", v: "+7 495 120-87-87" },
                { k: "Почта", v: "atelier@meridian.watch" },
              ].map((r) => (
                <div key={r.k} className="spec-row flex items-baseline justify-between gap-6 py-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel">{r.k}</span>
                  <span className="text-ivory text-sm md:text-base text-right">{r.v}</span>
                </div>
              ))}
            </Reveal>

            <Reveal delay={300} className="mt-8 flex items-start gap-4 text-ivory-dim">
              <BalanceIcon size={22} className="text-brass-400 shrink-0 mt-0.5" />
              <p className="text-sm font-light leading-relaxed max-w-md">
                Показ бесплатен и ни к чему не обязывает. Куратор ответит в течение часа в рабочее время.
              </p>
            </Reveal>
          </div>

          {/* Форма */}
          <div className="lg:col-span-6">
            <Reveal delay={150} className="relative border border-line bg-ink-850">
              <span className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-brass-500" />
              <span className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-brass-500" />

              {!sent ? (
                <form onSubmit={onSubmit} noValidate className="p-7 md:p-10">
                  <div className="flex items-baseline justify-between gap-4 mb-8">
                    <h3 className="font-display font-semibold text-ivory text-2xl">Запись на показ</h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">форма 05-Б</span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="bk-name" className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel block mb-2">
                        Имя *
                      </label>
                      <input
                        id="bk-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="Как к вам обращаться"
                        className={`field ${errors.name ? "field-error" : ""}`}
                      />
                      {errors.name && <p className="text-[12px] text-[#d98a7c] mt-2">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel block mb-2">
                        Телефон *
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        placeholder="+7 ___ ___-__-__"
                        className={`field ${errors.phone ? "field-error" : ""}`}
                      />
                      {errors.phone && <p className="text-[12px] text-[#d98a7c] mt-2">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="bk-model" className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel block mb-2">
                      Интересующая модель
                    </label>
                    <div className="relative">
                      <select id="bk-model" value={form.model} onChange={(e) => set("model", e.target.value)} className="field pr-10 cursor-pointer">
                        {MODELS.map((m) => (
                          <option key={m} value={m} className="bg-ink-900">
                            {m}
                          </option>
                        ))}
                      </select>
                      <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brass-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="bk-date" className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel block mb-2">
                      Желаемая дата
                    </label>
                    <input
                      id="bk-date"
                      type="date"
                      value={form.date}
                      min={new Date().toISOString().slice(0, 10)}
                      onChange={(e) => set("date", e.target.value)}
                      className={`field ${errors.date ? "field-error" : ""}`}
                    />
                    {errors.date && <p className="text-[12px] text-[#d98a7c] mt-2">{errors.date}</p>}
                  </div>

                  <div className="mt-5">
                    <label htmlFor="bk-comment" className="font-mono text-[10px] uppercase tracking-[0.22em] text-steel block mb-2">
                      Комментарий
                    </label>
                    <textarea
                      id="bk-comment"
                      rows={3}
                      value={form.comment}
                      onChange={(e) => set("comment", e.target.value)}
                      placeholder="Надпись для гравировки, вопросы по калибру…"
                      className="field resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-brass w-full justify-center mt-8 px-8 py-4 text-[13px] uppercase tracking-[0.24em] font-semibold">
                    <span>Отправить заявку</span>
                    <ArrowNE size={16} />
                  </button>
                  {touchedSubmit && Object.keys(errors).length > 0 && (
                    <p className="text-[12px] text-[#d98a7c] mt-4 text-center">Проверьте выделенные поля — и время сойдётся.</p>
                  )}
                </form>
              ) : (
                <div className="p-10 md:p-14 text-center">
                  <div className="mx-auto w-20 h-20 border border-brass-500 rotate-45 flex items-center justify-center mb-8">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#d4b57e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="-rotate-45">
                      <path d="M4 12.5l5 5L20 6.5" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-ivory text-3xl">Заявка принята</h3>
                  <p className="text-ivory-dim font-light leading-relaxed mt-4 max-w-sm mx-auto">
                    {form.name.trim()}, куратор свяжется с вами в течение часа в рабочее время. Модель «{form.model.split(" — ")[0]}» будет ждать в кабинете № 2.
                  </p>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brass-400 mt-6">
                    № заявки · MRD-{String(new Date().getTime()).slice(-6)}
                  </div>
                  <button
                    onClick={() => {
                      setForm(EMPTY);
                      setSent(false);
                      setTouchedSubmit(false);
                    }}
                    className="btn-ghost mt-10 text-[12px] uppercase tracking-[0.22em] font-semibold mx-auto"
                  >
                    <span className="btn-ghost-line">Записать ещё одного гостя</span>
                  </button>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
