"use client";
import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import { BRANDS, brandHref } from "../brands";
import { RdButton, SectionHead } from "../ui";
import { QUIZ_NEEDS, QUIZ_FLOWS, QUIZ_BRAND_RESULT, QUIZ_COPY } from "./quizData";

const EASE = [0.22, 1, 0.36, 1];
const slide = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.25 } },
};

export default function HelpMeChoose({ products = [] }) {
  const { t, lang } = useTranslation();
  const L = (o) => (o ? o[lang] || o.en : "");
  const [need, setNeed] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);

  const flow = need ? QUIZ_FLOWS[need.key] : [];
  const step = need ? answers.length : -1; // -1 = choose a need
  const done = need && answers.length >= flow.length;
  const total = flow.length || 2;

  const choose = (fn, id) => {
    setPicked(id);
    setTimeout(() => { setPicked(null); fn(); }, 320);
  };
  const reset = () => { setNeed(null); setAnswers([]); };
  const back = () => (answers.length ? setAnswers(answers.slice(0, -1)) : setNeed(null));

  // Result
  let result = null;
  if (done) {
    const productId = answers.map((a) => a.product).filter(Boolean).pop();
    const p = products.find((x) => String(x.id) === String(productId));
    const brand = BRANDS[need.brand];
    result = p
      ? { name: p.name, img: p.thumbnail || brand.pack, href: `/${lang}/product/${p.slug}/` }
      : { name: L(QUIZ_BRAND_RESULT[need.key]), img: brand.pack, href: brandHref(lang, need.brand) };
    result.desc = t(`rd.brands.${need.brand}.desc`);
  }

  const progress = done ? 3 : step + 1;

  return (
    <section id="help-me-choose" className="scroll-mt-20 bg-rd-soft py-16 lg:py-[100px]">
      <div className="rd-container">
        <SectionHead eyebrow={t("rd.quiz.eyebrow")} title={t("rd.quiz.title")} />

        {need && (
          <div className="mt-8 flex gap-6" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <span key={n} className="h-0.5 flex-1 overflow-hidden bg-[#bababa]">
                <span className="block h-full bg-rd-red transition-[width] duration-700 ease-out" style={{ width: progress >= n ? "100%" : "0%" }} />
              </span>
            ))}
          </div>
        )}

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {!need && (
              <m.ul key="needs" {...slide} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                {QUIZ_NEEDS.map((q, i) => (
                  <li key={q.key} className={i === 4 ? "col-span-2 md:col-span-1" : ""}>
                    <button
                      type="button"
                      onClick={() => choose(() => setNeed(q), q.key)}
                      className={`group/q flex h-full w-full flex-col items-center justify-center gap-6 rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(1,32,60,0.08)] ${
                        picked === q.key ? "scale-[0.97] border-rd-blue bg-rd-sky" : "border-transparent hover:border-rd-blue"
                      }`}
                    >
                      {q.raw ? (
                        <img src={q.icon} alt="" className="size-12" />
                      ) : (
                        <span className="flex size-12 items-center justify-center rounded-full bg-rd-sky transition-transform duration-500 group-hover/q:scale-110">
                          <img src={q.icon} alt="" className="size-8" />
                        </span>
                      )}
                      <span className="text-center text-[18px] font-medium text-rd-ink lg:text-[24px]">{t(`rd.quiz.${q.key}`)}</span>
                    </button>
                  </li>
                ))}
              </m.ul>
            )}

            {need && !done && (
              <m.div key={`q-${step}`} {...slide}>
                <p className="text-[16px] text-rd-muted lg:text-[18px]">
                  {L(QUIZ_COPY.question).replace("{n}", step + 1).replace("{total}", total)}
                </p>
                <h3 className="mt-1 text-[28px] leading-[1.25] text-rd-ink lg:text-[48px]">{L(flow[step].q)}</h3>
                <ul className="mt-8 grid gap-4 md:grid-cols-2">
                  {flow[step].options.map((o) => (
                    <li key={o.v}>
                      <button
                        type="button"
                        onClick={() => choose(() => setAnswers([...answers, o]), o.v)}
                        className={`flex w-full flex-col items-start gap-3 rounded-2xl border bg-white p-6 text-start transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(1,32,60,0.08)] lg:gap-4 ${
                          picked === o.v ? "scale-[0.98] border-rd-blue bg-rd-sky" : "border-transparent hover:border-rd-blue"
                        }`}
                      >
                        <span className="text-[20px] font-medium text-rd-ink lg:text-[26px]">{L(o.t)}</span>
                        <span className="text-[15px] text-rd-muted lg:text-[18px]">{L(o.s)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={back} className="mt-6 inline-flex items-center gap-2 text-[15px] text-rd-navy hover:text-rd-blue">
                  <img src="/redesign/chev-l.svg" alt="" className="rd-flip size-4" />
                  {L(QUIZ_COPY.back)}
                </button>
              </m.div>
            )}

            {done && result && (
              <m.div key="result" {...slide} className="flex flex-col gap-8">
                <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
                  <m.div
                    initial={{ scale: 0.85, opacity: 0, rotate: -4 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
                    className="flex h-[240px] w-full items-center justify-center rounded-3xl bg-white p-6 md:h-[289px] md:w-[292px] md:shrink-0"
                  >
                    <img src={result.img} alt={result.name} className="max-h-full max-w-full object-contain" />
                  </m.div>
                  <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-3">
                      <p className="text-[16px] text-rd-muted lg:text-[18px]">{L(QUIZ_COPY.result)}</p>
                      <h3 className="text-[32px] leading-[1.15] text-rd-ink lg:text-[48px]">{result.name}</h3>
                      <p className="max-w-[560px] text-[16px] text-rd-muted lg:text-[18px]">{result.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <RdButton href={result.href}>{t("rd.common.shopNow")}</RdButton>
                      <RdButton href={`/${lang}/where-to-buy/`} variant="outlineNavy">{t("rd.common.whereToBuy")}</RdButton>
                    </div>
                  </div>
                </div>
                <div>
                  <RdButton onClick={reset} variant="outlineNavy" size="md" className="font-normal!">
                    {L(QUIZ_COPY.again)}
                  </RdButton>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
