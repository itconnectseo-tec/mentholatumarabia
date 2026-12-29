"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import { BRANDS, DISCOVER_ORDER, brandHref } from "../brands";
import { RdButton, SectionHead, RoundIconButton, stripQuotes } from "../ui";
import ScaleReveal from "./ScaleReveal";
import { Reveal } from "../motion";

/* ---------------- Discover our brands (scroll deck, as in Figma) ----------------
   The section pins while you scroll: each brand card slides up over the one
   before, which steps back (a little smaller, 16px higher) so the earlier
   cards peek above the front one. Ends with Hada Labo in front. */
function BrandCard({ k, i, t, lang }) {
  const b = BRANDS[k];
  const flip = i % 2 === 1;
  return (
    <article
      className={`relative flex h-full flex-col gap-5 rounded-[28px] border border-rd-navy/[0.06] p-3 shadow-[0_-14px_20px_rgba(1,32,60,0.12)] lg:flex-row lg:items-center lg:gap-14 lg:p-[23px] ${flip ? "lg:flex-row-reverse" : ""}`}
      style={{ backgroundColor: b.cardBg }}
    >
      <div className="relative h-[220px] shrink-0 overflow-hidden rounded-[20px] lg:h-[360px] lg:w-[604px]">
        <img src={b.photo} alt={t(`rd.brands.${k}.name`)} loading="lazy" className="size-full object-cover" />
        <span className="absolute end-3.5 top-3.5 flex size-12 items-center justify-center rounded-full bg-white/90 lg:size-16">
          <img src={b.iconAlt} alt="" className="size-5 lg:size-[22px]" />
        </span>
      </div>
      <div className="flex flex-col items-start px-3 pb-4 lg:px-0 lg:pb-0">
        <p className="text-[12px] text-rd-muted">{t(`rd.brands.${k}.kicker`)}</p>
        <h3 className="mt-2 text-[28px] font-medium text-rd-navy lg:text-[36px]">{t(`rd.brands.${k}.name`)}</h3>
        <p className="mt-3 max-w-[420px] text-[15px] leading-[1.6] text-rd-muted">{t(`rd.brands.${k}.long`)}</p>
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-11">
          <RdButton href={brandHref(lang, k)} variant="solid" color={b.ctaColor} fillColor="#01203c" size="md" className="font-normal!">
            {t("rd.common.shopNow")}
          </RdButton>
          <RdButton href={brandHref(lang, k)} variant="outlineNavy" size="md">
            {t("rd.common.exploreBrand")}
          </RdButton>
        </div>
      </div>
    </article>
  );
}

function DeckCard({ progress, i, n, children }) {
  // a = how many cards have arrived (0 … n-1, fractional while moving)
  const a = useTransform(progress, [0, 1], [0, n - 1]);
  const y = useTransform(a, (v) => {
    const d = v - i;
    if (d < 0) return `${Math.min(1, -d) * 115}%`; // still waiting below
    return `${-Math.min(d, n - 1) * 16 - Math.min(d, 1) * 10}px`; // stepped back
  });
  const scale = useTransform(a, (v) => 1 - Math.min(Math.max(v - i, 0), 1) * 0.05);
  return (
    <m.li className="absolute inset-0 origin-top" style={{ y, scale, zIndex: i + 1 }}>
      {children}
    </m.li>
  );
}

export function DiscoverBrands() {
  const { t, lang } = useTranslation();
  const reduce = useReducedMotion();
  const runway = useRef(null);
  const { scrollYProgress } = useScroll({ target: runway, offset: ["start start", "end end"] });
  const n = DISCOVER_ORDER.length;
  if (reduce) {
    return (
      <section className="bg-white py-16 lg:py-[100px]">
        <div className="rd-container">
          <SectionHead eyebrow={t("rd.discover.eyebrow")} title={t("rd.discover.title")} />
          <ul className="mt-10 flex flex-col gap-6 lg:mt-12">
            {DISCOVER_ORDER.map((k, i) => <li key={k}><BrandCard k={k} i={i} t={t} lang={lang} /></li>)}
          </ul>
        </div>
      </section>
    );
  }
  return (
    <section ref={runway} data-rv-skip className="relative bg-white" style={{ height: `calc(100vh + ${(n - 1) * 55}vh)` }}>
      <div className="sticky top-16 flex h-[calc(100vh-64px)] flex-col justify-center overflow-hidden lg:top-[72px] lg:h-[calc(100vh-72px)]">
        <div className="rd-container w-full">
          <SectionHead eyebrow={t("rd.discover.eyebrow")} title={t("rd.discover.title")} />
          <ul className="relative mt-[88px] h-[460px] lg:mt-[106px] lg:h-[408px]">
            {DISCOVER_ORDER.map((k, i) => (
              <DeckCard key={k} progress={scrollYProgress} i={i} n={n}>
                <BrandCard k={k} i={i} t={t} lang={lang} />
              </DeckCard>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Family film ---------------- */
const VIDEO_URL = "https://cdn.mentholatumarabia.com/videos/homeVideo.mp4";

export function FamilyFilm() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <section className="relative h-[338px] overflow-hidden lg:h-[518px]">
      <ScaleReveal className="absolute inset-0">
        <img src="/redesign/film-image.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      </ScaleReveal>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("rd.film.play")}
        className="absolute left-1/2 top-1/2 size-[66px] -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110"
      >
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-white/40" />
        <img src="/redesign/play-pulse.svg" alt="" className="absolute inset-[-22.5%] size-[145%] max-w-none" />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <button type="button" aria-label={t("rd.film.close")} className="absolute end-5 top-5 text-4xl text-white">×</button>
            <video
              src={VIDEO_URL}
              controls
              autoPlay
              playsInline
              className="max-h-[85vh] w-full max-w-[1100px] rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- What customers say ---------------- */
const FACES = ["/redesign/face-1.webp", "/redesign/face-2.webp", "/redesign/face-3.webp"];

export function Reviews({ reviews = [] }) {
  const { t } = useTranslation();
  const [i, setI] = useState(0);
  const n = reviews.length;
  useEffect(() => {
    if (n < 2) return;
    const id = setTimeout(() => setI((v) => (v + 1) % n), 7000);
    return () => clearTimeout(id);
  }, [i, n]);
  if (!n) return null;
  const r = reviews[i];
  const initials = (r.user_name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="rd-container">
        <SectionHead eyebrow={t("rd.reviews.eyebrow")} title={t("rd.reviews.title")} />
        <div className="mt-10 flex flex-col-reverse gap-10 lg:flex-row lg:gap-[72px]">
          <div className="relative overflow-hidden rounded-3xl bg-rd-blue p-7 text-white lg:h-[440px] lg:w-[340px] lg:shrink-0">
            <span className="absolute start-2 top-[104px] h-[202px] w-[135px] rounded-full bg-white/[0.08] blur-[19px]" />
            <span className="absolute end-0 top-[220px] h-[139px] w-[135px] rounded-full bg-white/[0.08] blur-[19px]" />
            <p className="relative text-[22px] font-medium">{t("rd.reviews.voices")}</p>
            <p className="relative mt-3 max-w-[284px] text-[15px] leading-[1.6] text-white/90">{t("rd.reviews.voicesText")}</p>
            <div className="relative mt-10 flex items-center gap-3 lg:absolute lg:bottom-7 lg:mt-0">
              <div className="flex">
                {FACES.map((f, k) => (
                  <img key={f} src={f} alt="" className="size-9 rounded-full border-2 border-rd-blue" style={{ marginInlineStart: k ? -10 : 0 }} />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <img key={k} src="/redesign/icon-star.svg" alt="" className="size-3" />
                  ))}
                </div>
                <p className="text-[12px]">{t("rd.reviews.count")}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <img src="/redesign/icon-quote.svg" alt="" className="rd-flip size-11" />
            <div className="relative mt-4 min-h-[180px] overflow-hidden lg:min-h-[200px]">
              <AnimatePresence mode="wait">
                <m.blockquote
                  key={r.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p dir="auto" className="text-[26px] leading-[1.28] tracking-[-0.015em] text-rd-ink lg:text-[44px]">
                    {stripQuotes(r.comment)}
                  </p>
                  <footer className="mt-5 flex items-center gap-3.5">
                    {r.image ? (
                      <img src={r.image} alt="" className="size-[52px] rounded-full object-cover" />
                    ) : (
                      <span className="flex size-[52px] items-center justify-center rounded-full bg-rd-sky text-[16px] font-medium text-rd-blue">
                        {initials}
                      </span>
                    )}
                    <span className="flex flex-col">
                      <cite className="text-[17px] font-medium not-italic text-rd-navy">{r.user_name}</cite>
                      {r.user_job_title && (
                        <span className="text-[12px] uppercase tracking-[0.14em] text-rd-muted">{r.user_job_title}</span>
                      )}
                    </span>
                  </footer>
                </m.blockquote>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex items-center gap-[18px] lg:mt-auto">
              <span className="text-[13px] tracking-[0.06em] text-rd-muted" dir="ltr">
                {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              <div className="flex flex-1 gap-1.5 lg:flex-none">
                {reviews.map((rv, k) => (
                  <span key={rv.id} className="h-0.5 flex-1 overflow-hidden bg-rd-line lg:w-[60px] lg:flex-none">
                    <span
                      key={k === i ? `on-${i}` : `off-${k}`}
                      className="block h-full bg-rd-blue"
                      style={k === i ? { animation: "rd-fill 7s linear forwards" } : { width: k < i ? "100%" : "0%" }}
                    />
                  </span>
                ))}
              </div>
              <RoundIconButton dir="prev" label={t("rd.common.prev")} onClick={() => setI((v) => (v - 1 + n) % n)} />
              <RoundIconButton dir="next" label={t("rd.common.next")} onClick={() => setI((v) => (v + 1) % n)} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Read, learn, feel better ---------------- */
export function Articles({ blogs = [] }) {
  const { t, lang } = useTranslation();
  if (!blogs.length) return null;
  return (
    <section className="bg-white pb-16 lg:pb-[100px]">
      <div className="rd-container">
        <div className="flex items-end justify-between gap-6">
          <SectionHead eyebrow={t("rd.articles.eyebrow")} title={t("rd.articles.title")} />
          <RdButton href={`/${lang}/blogs/`} variant="outlineBlue" size="md" className="max-md:hidden!">
            {t("rd.nav.blog")}
          </RdButton>
        </div>
        <ul className="rd-rail -mx-5 mt-10 gap-6 px-5 md:mx-0 md:px-0">
          {blogs.slice(0, 3).map((b) => (
            <li key={b.slug} className="w-[78%] shrink-0 sm:w-[46%] lg:w-[calc((100%-48px)/3)]">
              <article>
                <Link href={`/${lang}/blogs/${b.slug}/`} prefetch={false} className="group block h-[430px] overflow-hidden rounded-[20px] lg:h-[380px]">
                  <img src={b.thumbnail || b.image} alt={b.title} loading="lazy"
                       className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </Link>
                <p className="flex justify-between gap-3 px-2 pt-[18px] text-[12px] uppercase text-rd-ink">
                  <span>{b.category || t("rd.articles.tag")}</span>
                  {b.read_time && <span>{b.read_time}</span>}
                </p>
                <h3 className="px-2 pt-3.5 text-[22px] leading-[1.5] text-rd-ink lg:text-[20px] lg:font-medium">
                  <Link href={`/${lang}/blogs/${b.slug}/`} prefetch={false} className="hover:text-rd-blue">{b.title}</Link>
                </h3>
                <Link href={`/${lang}/blogs/${b.slug}/`} prefetch={false}
                      className="mx-2 mt-3.5 inline-flex items-center gap-1.5 text-[16px] text-rd-red hover:gap-2.5 transition-all">
                  {t("rd.common.readMore")}
                  <img src="/redesign/arrow-red.svg" alt="" className="rd-flip size-4" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
export function FinalCta() {
  const { t, lang } = useTranslation();
  return (
    <section className="relative overflow-hidden">
      <ScaleReveal className="absolute inset-0">
        <img src="/redesign/photo-8.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover rtl:-scale-x-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06120ab3] via-[#06120a61] via-[42%] to-transparent to-[68%] rtl:bg-gradient-to-l" />
      </ScaleReveal>
      <Reveal className="rd-container relative py-16 lg:py-[90px]" amount={0.6}>
        <h2 className="max-w-[560px] text-[32px] capitalize leading-[1.35] text-white lg:text-[46px]">{t("rd.cta.title")}</h2>
        <p className="mt-4 max-w-[400px] text-[16px] leading-[1.6] text-white/95">{t("rd.cta.text")}</p>
        <div className="mt-8 flex flex-wrap gap-4 lg:mt-[54px]">
          <RdButton href={`/${lang}/shop/`} variant="solid" color="#e4242c">{t("rd.common.shopNow")}</RdButton>
          <RdButton href={`/${lang}/where-to-buy/`} variant="ghostWhite">{t("rd.common.whereToBuy")}</RdButton>
        </div>
      </Reveal>
    </section>
  );
}
