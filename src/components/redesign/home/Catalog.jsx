"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import { BRANDS, BRAND_BY_ID, brandHref } from "../brands";
import { RdButton, SectionHead, RoundIconButton } from "../ui";

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};
const productHref = (lang, p) => `/${lang}/product/${p.slug}/`;

function useRail() {
  const ref = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft);
    setEdges({ start: pos < 4, end: pos > max - 4 });
  }, []);
  useEffect(() => {
    update();
    const el = ref.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);
  const go = (dir) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 24 : 360;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({ left: (dir === "next" ? step : -step) * (rtl ? -1 : 1), behavior: "smooth" });
  };
  return { ref, edges, go };
}

/* ---------------- What's new ---------------- */
// The dashboard has no "new" flag yet, so this list is curated by product ID.
const WHATS_NEW = [
  { id: 67, tag: "tagNew" },
  { id: 59, tag: "tagLaunch" },
  { id: 66, tag: "tagNew" },
  { id: 64, tag: "tagLaunch" },
];

// The approved Figma "What's new" cards. The dashboard has no "what's new"
// field, so the list lives here; data passed in `curated` replaces it.
const WHATS_NEW_FIGMA = {
  "en": [
    {
      "slug": "deep-freeze-cold-spray",
      "brand_id": 24,
      "tag": "New product",
      "title": "Deep Freeze Cold Spray",
      "desc": "Instant cooling, on the move.",
      "image": "/redesign/wn1.webp"
    },
    {
      "slug": "deep-heat-rub",
      "brand_id": 23,
      "tag": "Launch",
      "title": "Deep Heat Rub, reformulated",
      "desc": "A warming rub for everyday muscular stiffness.",
      "image": "/redesign/wn2.webp"
    },
    {
      "slug": "rohto-cool",
      "brand_id": 27,
      "tag": "Campaign",
      "title": "Rohto eye care, now regional",
      "desc": "Japanese eye care arriving across the Gulf.",
      "image": "/redesign/wn3.webp"
    },
    {
      "slug": "moisturizing-sheet-mask",
      "brand_id": 26,
      "tag": "Update",
      "title": "Hada Labo Tokyo hydration",
      "desc": "Simple layering for dry climates.",
      "image": "/redesign/wn4.webp"
    }
  ],
  "ar": [
    {
      "slug": "deep-freeze-cold-spray",
      "brand_id": 24,
      "tag": "منتج جديد",
      "title": "بخاخ ديب فريز البارد",
      "desc": "تبريد فوري أثناء الحركة.",
      "image": "/redesign/wn1.webp"
    },
    {
      "slug": "deep-heat-rub",
      "brand_id": 23,
      "tag": "إطلاق",
      "title": "ديب هيت راب بتركيبة جديدة",
      "desc": "كريم دافئ لتيبّس العضلات اليومي.",
      "image": "/redesign/wn2.webp"
    },
    {
      "slug": "rohto-cool",
      "brand_id": 27,
      "tag": "حملة",
      "title": "عناية روهتو بالعين، الآن في المنطقة",
      "desc": "عناية يابانية بالعين تصل إلى الخليج.",
      "image": "/redesign/wn3.webp"
    },
    {
      "slug": "moisturizing-sheet-mask",
      "brand_id": 26,
      "tag": "تحديث",
      "title": "ترطيب هادا لابو طوكيو",
      "desc": "طبقات بسيطة للأجواء الجافة.",
      "image": "/redesign/wn4.webp"
    }
  ]
};

export function WhatsNew({ products = [], curated: fromData }) {
  const { t, lang } = useTranslation();
  const curated = fromData || WHATS_NEW_FIGMA[lang === "ar" ? "ar" : "en"];
  const byId = Object.fromEntries(products.map((p) => [String(p.id), p]));
  // A curated list (title, line, tag, image) wins when the data provides one.
  const items = Array.isArray(curated) && curated.length
    ? curated.map((c, k) => ({ p: { id: `c${k}`, slug: c.slug, brand_id: c.brand_id, name: c.title, thumbnail: c.image }, label: c.tag, line: c.desc }))
    : WHATS_NEW.map((w) => ({ ...w, p: byId[String(w.id)] })).filter((w) => w.p);
  if (!items.length) return null;
  return (
    <section className="bg-white py-16 lg:py-[100px]">
      <div className="rd-container">
        <div className="flex items-end justify-between gap-6">
          <SectionHead eyebrow={t("rd.whatsNew.eyebrow")} title={t("rd.whatsNew.title")} />
          <RdButton href={`/${lang}/shop/`} variant="outlineBlue" size="md" className="max-md:hidden!">
            {t("rd.common.shopAll")}
          </RdButton>
        </div>
        <ul className="rd-rail -mx-5 mt-10 gap-6 px-5 md:mx-0 md:px-0">
          {items.map(({ p, tag, label, line }, i) => (
            <m.li key={p.id} {...reveal} transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="w-[78%] shrink-0 sm:w-[46%] lg:w-[calc((100%-72px)/4)]">
              <article className="group/card flex h-full flex-col rounded-[20px] bg-rd-soft px-3 pb-5 pt-3 transition-all max-md:px-4 duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_18px_40px_rgba(1,32,60,0.10)]">
                <span className="self-start rounded-full bg-[#fce9ea] px-[9px] py-[3px] text-[10px] font-medium text-rd-red">
                  {label || t(`rd.whatsNew.${tag}`)}
                </span>
                <Link href={productHref(lang, p)} prefetch={false} className="group relative block h-[320px] lg:h-[300px]">
                  <img src={p.thumbnail} alt={p.name} loading="lazy"
                       className="absolute inset-[4%] size-[92%] object-contain transition-transform duration-700 group-hover/card:scale-[1.07] group-hover/card:-rotate-2" />
                </Link>
                <div className="flex flex-1 flex-col px-3 pt-2">
                  <h3 className="text-[18px] font-medium text-rd-navy lg:text-[16px]">{p.name}</h3>
                  <p className="mt-2 text-[16px] leading-[1.6] text-rd-muted lg:text-[14px]">
                    {line || t(`rd.brands.${(BRAND_BY_ID[String(p.brand_id)] || BRANDS.heat).key}.tag`)}
                  </p>
                </div>
                <div className="px-3 pt-4">
                  <RdButton href={productHref(lang, p)} variant="line" size="md">{t("rd.common.shopNow")}</RdButton>
                </div>
              </article>
            </m.li>
          ))}
        </ul>
        <RdButton href={`/${lang}/shop/`} variant="outlineBlue" size="md" className="mt-8 hidden!">
          {t("rd.common.shopAll")}
        </RdButton>
      </div>
    </section>
  );
}

/* ---------------- Shop by need ---------------- */
// Category IDs from the API → short descriptions from the design.
const NEED_COPY = { 2: "c2", 4: "c4", 1: "c1", 3: "c3" };
const NEED_ORDER = [2, 4, 1, 3];

export function ShopByNeed({ categories = [] }) {
  const { t, lang } = useTranslation();
  const sorted = [...categories].sort(
    (a, b) => NEED_ORDER.indexOf(Number(a.id)) - NEED_ORDER.indexOf(Number(b.id))
  );
  if (!sorted.length) return null;
  return (
    <section className="bg-white pb-16 lg:pb-[100px]">
      <div className="rd-container">
        <SectionHead eyebrow={t("rd.need.eyebrow")} title={t("rd.need.title")} />
        <ul className="rd-rail -mx-5 mt-10 gap-6 px-5 md:mx-0 md:px-0">
          {sorted.map((c, i) => (
            <m.li key={c.id} {...reveal} transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="w-[78%] shrink-0 sm:w-[46%] lg:w-[calc((100%-48px)/3)]">
              <article className="group/card flex h-full flex-col overflow-hidden rounded-[20px] bg-rd-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(1,32,60,0.10)]">
                <Link href={`/${lang}/categories/${c.id}/`} prefetch={false} className="group block h-[400px] overflow-hidden lg:h-[360px]">
                  <img src={c.image} alt={c.name} loading="lazy"
                       className="size-full object-cover transition-transform duration-700 group-hover/card:scale-[1.06]" />
                </Link>
                <div className="flex flex-1 flex-col gap-2 px-6 py-5">
                  <h3 className="text-[18px] font-medium text-rd-navy lg:text-[16px]">{c.name}</h3>
                  <p className="flex-1 text-[15px] leading-[1.6] text-rd-muted lg:text-[14px]">
                    {NEED_COPY[c.id] ? t(`rd.need.${NEED_COPY[c.id]}`) : c.desc}
                  </p>
                  <div className="pt-3">
                    <RdButton href={`/${lang}/categories/${c.id}/`} variant="line" size="md">{t("rd.common.explore")}</RdButton>
                  </div>
                </div>
              </article>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Which one is right for you ---------------- */
export function WhichOne() {
  const { t, lang } = useTranslation();
  const keys = ["heat", "freeze", "relief"];
  return (
    <section className="bg-white pb-16 lg:pb-[100px]">
      <div className="rd-container">
        <SectionHead eyebrow={t("rd.compare.eyebrow")} title={t("rd.compare.title")} />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {keys.map((k, i) => {
            const b = BRANDS[k];
            return (
              <m.li key={k} {...reveal} transition={{ duration: 0.6, delay: i * 0.1 }}>
                <article className="group/card flex h-full flex-col rounded-[24px] bg-rd-soft p-6 transition-all duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_18px_40px_rgba(1,32,60,0.10)]">
                  <div className="h-[200px] lg:h-[247px]">
                    <img src={b.compare} alt={t(`rd.brands.${k}.name`)} loading="lazy" className="size-full object-contain transition-transform duration-700 group-hover/card:scale-[1.06]" />
                  </div>
                  <p className="flex items-center gap-2 pb-2.5 pt-6 text-[12px] tracking-[0.04em]"
                     style={{ color: b.labelColor || b.color }}>
                    <span className="size-1.5 rounded-full" style={{ backgroundColor: b.labelColor || b.color }} />
                    {t(`rd.brands.${k}.label`)}
                  </p>
                  <h3 className="text-[34px] text-rd-navy lg:text-[32px]">{t(`rd.brands.${k}.name`)}</h3>
                  <p className="pt-2.5 text-[15px] text-rd-muted lg:text-[14px]">{t(`rd.brands.${k}.desc`)}</p>
                  <hr className="mb-4 mt-[22px] border-rd-rule" />
                  <p className="flex-1 text-[14px] text-rd-ink">{t(`rd.brands.${k}.tag`)}</p>
                  <div className="pt-5">
                    <RdButton href={brandHref(lang, k)} variant="solid" color={b.compareCta || b.ctaColor}
                              size="md" arrow={false} className="w-full font-normal!">
                      {t("rd.common.shopNow")}
                    </RdButton>
                  </div>
                </article>
              </m.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Best selling products ---------------- */
export function BestSellers({ products = [] }) {
  const { t, lang } = useTranslation();
  const { ref, edges, go } = useRail();
  if (!products.length) return null;
  return (
    <section className="bg-rd-soft py-16 lg:py-[100px]">
      <div className="rd-container">
        <div className="flex items-end justify-between gap-6">
          <SectionHead eyebrow={t("rd.best.eyebrow")} title={t("rd.best.title")} />
          <div className="hidden items-center gap-3 md:flex">
            <RdButton href={`/${lang}/shop/`} variant="outlineBlue" size="md">{t("rd.common.shopAll")}</RdButton>
            <RoundIconButton dir="prev" label={t("rd.common.prev")} onClick={() => go("prev")} disabled={edges.start} />
            <RoundIconButton dir="next" label={t("rd.common.next")} onClick={() => go("next")} disabled={edges.end} />
          </div>
        </div>
        <div className="mt-5 flex gap-3 md:hidden">
          <RoundIconButton dir="prev" label={t("rd.common.prev")} onClick={() => go("prev")} disabled={edges.start} />
          <RoundIconButton dir="next" label={t("rd.common.next")} onClick={() => go("next")} disabled={edges.end} />
        </div>
        <ul ref={ref} className="rd-rail -mx-5 mt-10 gap-6 px-5 md:mx-0 md:px-0">
          {products.map((p) => {
            const b = BRAND_BY_ID[String(p.brand_id)];
            return (
              <li key={p.id} className="w-[74%] shrink-0 sm:w-[44%] lg:w-[340px]">
                <article className="group/card flex flex-col gap-1.5">
                  <Link
                    href={productHref(lang, p)}
                    prefetch={false}
                    className="group relative block h-[300px] overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_50%_45%,#fff_0%,rgba(255,255,255,0)_70%)] lg:h-[300px]"
                  >
                    <img src={p.thumbnail} alt={p.name} loading="lazy"
                         className="absolute inset-[7%] size-[86%] object-contain transition-transform duration-700 group-hover/card:scale-[1.08]" />
                  </Link>
                  {b && (
                    <p className="text-[14px]" style={{ color: b.color }}>{t(`rd.brands.${b.key}.name`)}</p>
                  )}
                  <h3 className="text-[18px] font-medium text-rd-navy">{p.name}</h3>
                  {(p.short || b) && <p className="text-[14px] text-rd-muted">{p.short || t(`rd.brands.${b.key}.tag`)}</p>}
                  <div className="pt-2.5">
                    <RdButton href={productHref(lang, p)} variant="line" size="md">{t("rd.common.shopNow")}</RdButton>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
