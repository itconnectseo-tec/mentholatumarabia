"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { BRANDS } from "../brands";
import { Breadcrumb, ProductCard, fmt } from "../shared";
import { Reveal } from "../motion";

const R = "/redesign";
// Order used on the store page (Figma: Collection — All products)
export const STORE_ORDER = ["heat", "freeze", "relief", "hada", "rohto"];
const PILL_LABEL = { heat: "Deep Heat", freeze: "Deep Freeze", relief: "Deep Relief", hada: "Hada Labo", rohto: "Rohto" };

// Each brand's cover video from the current site (same files on the CDN).
const V = "https://cdn.mentholatumarabia.com/videos";
const BRAND_VIDEO = { heat: `${V}/deep_heat_web.mp4`, freeze: `${V}/deep_web.mp4`, relief: `${V}/deep_rel_web.mp4`, hada: `${V}/heda__web.mp4`, rohto: `${V}/rohto_web.mp4` };

/** Brand photo first, then the brand video fades in over it once it plays.
 *  Muted + inline so phones autoplay it; paused when off screen; with
 *  "reduce motion" or data saver on, the photo stays. */
function CoverVideo({ src, photo }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [use, setUse] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const save = navigator.connection?.saveData;
    setUse(!reduce && !save);
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!use || !v) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, [use]);
  return (
    <>
      <img src={photo} alt="" className="rd-kenburns absolute inset-0 size-full object-cover" />
      {use && (
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => setOn(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </>
  );
}

const countLabel = (t, n) => (n === 1 ? t("rd.collection.countOne") : fmt(t("rd.collection.count"), { n }));

function Hero({ brandKey, total, category }) {
  const { t } = useTranslation();
  const b = brandKey ? BRANDS[brandKey] : null;
  const title = category ? category.name : b ? (brandKey === "hada" ? "Hada Labo Tokyo" : t(`rd.brands.${brandKey}.name`)) : t("rd.collection.title");
  return (
    <section className="mt-6 grid overflow-hidden rounded-[24px] bg-rd-sky p-4 sm:p-6 lg:mt-[51px] lg:grid-cols-[1fr_560px] lg:items-center lg:gap-6 lg:rounded-[32px] lg:p-6">
      <div className="order-2 px-2 pb-4 pt-6 lg:order-1 lg:px-6 lg:py-10">
        <Reveal as="p" className="text-[13px] font-medium text-rd-blue">
          {category ? t("rd.collection.byNeed") : b ? t(`rd.collection.kicker.${brandKey}`) : t("rd.collection.eyebrow")}
        </Reveal>
        <Reveal as="h1" delay={0.12} className="mt-2 text-[30px] font-medium leading-[1.15] text-rd-navy lg:mt-5 lg:text-[52px]">
          {title}
        </Reveal>
        <Reveal as="p" delay={0.24} className="mt-4 max-w-[560px] text-[16px] leading-[1.6] text-rd-muted lg:mt-6 lg:text-[17px]">
          {category ? category.desc : b ? t(`rd.brands.${brandKey}.long`) : t("rd.collection.text")}
        </Reveal>
        <Reveal delay={0.36} className="mt-4">
          <span className="inline-flex rounded-full bg-white px-3.5 py-1.5 text-[14px] font-medium text-rd-blue">{countLabel(t, total)}</span>
        </Reveal>
      </div>
      <div className="relative order-1 aspect-[560/330] overflow-hidden rounded-[18px] lg:order-2 lg:rounded-[24px]">
        {b && !category && BRAND_VIDEO[brandKey] ? (
          <CoverVideo src={BRAND_VIDEO[brandKey]} photo={b.photo} />
        ) : (
          <img
            src={category?.image || (b ? b.photo : `${R}/coll/hero-all.webp`)}
            alt=""
            className="rd-kenburns absolute inset-0 size-full object-cover"
          />
        )}
      </div>
    </section>
  );
}

function Pills({ active }) {
  const { t, lang } = useTranslation();
  const items = [{ key: null, label: t("rd.collection.all"), href: `/${lang}/shop/` }].concat(
    STORE_ORDER.map((k) => ({ key: k, label: PILL_LABEL[k], href: `/${lang}/brand/${BRANDS[k].id}/` })),
  );
  return (
    <nav aria-label={t("rd.collection.title")} className="-mx-5 mt-8 overflow-x-auto px-5 lg:mx-0 lg:mt-10 lg:px-0">
      <ul className="flex gap-3">
        {items.map((it) => {
          const on = it.key === active;
          return (
            <li key={it.label} className="shrink-0">
              <Link
                href={it.href}
                prefetch={false}
                aria-current={on ? "page" : undefined}
                className={`flex h-10 items-center rounded-full border px-4 text-[14px] transition-colors lg:h-11 lg:px-[22px] lg:text-[15px] ${
                  on ? "border-rd-blue bg-rd-blue font-medium text-white" : "border-[#d3dae1] text-rd-ink hover:border-rd-blue hover:text-rd-blue"
                }`}
              >
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Grid({ products }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
      {products.map((p, i) => (
        <Reveal as="li" key={p.id || p.slug} delay={0.2 + (i % 4) * 0.15}>
          <ProductCard p={p} />
        </Reveal>
      ))}
    </ul>
  );
}

const subscribeUrl = (cb) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};
const readQuery = () => new URLSearchParams(window.location.search).get("q") || "";

export default function Collection({ products = [], brandKey = null, category = null }) {
  const { t, lang } = useTranslation();
  const byBrand = (k) => products.filter((p) => String(p.brand_id) === String(BRANDS[k].id));
  const q = useSyncExternalStore(subscribeUrl, readQuery, () => "").trim();
  const searching = !brandKey && !category && q.length > 0;
  const needle = q.toLowerCase();
  const shown = category ? category.products : brandKey ? byBrand(brandKey) : searching ? products.filter((p) => (p.name || "").toLowerCase().includes(needle)) : products;
  const crumbs = [{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t("rd.crumbs.store"), href: `/${lang}/shop/` }];
  if (brandKey) crumbs.push({ label: PILL_LABEL[brandKey] });
  if (category) crumbs.push({ label: category.name });

  return (
    <div className="pb-20 pt-5 lg:pb-[120px] lg:pt-6">
      <div className="rd-container">
        <Breadcrumb items={crumbs} />
        <Hero brandKey={brandKey} total={shown.length} category={category} />
        <Pills active={category ? "none" : brandKey} />

        {searching ? (
          <section className="mt-10" aria-live="polite">
            <h2 className="mb-6 flex flex-wrap items-baseline gap-2.5 text-[22px] font-medium text-rd-navy lg:mb-10 lg:text-[32px]">
              {fmt(t("rd.search.resultsFor"), { q })}
              <span className="text-[13px] font-normal text-rd-muted lg:text-[15px]">{countLabel(t, shown.length)}</span>
            </h2>
            {shown.length ? <Grid products={shown} /> : <p className="py-16 text-center text-rd-muted">{t("rd.search.none")}</p>}
          </section>
        ) : brandKey || category ? (
          <div className="mt-10">
            {shown.length ? <Grid products={shown} /> : <p className="py-16 text-center text-rd-muted">{t("rd.collection.empty")}</p>}
          </div>
        ) : (
          STORE_ORDER.map((k) => {
            const list = byBrand(k);
            if (!list.length) return null;
            return (
              <section key={k} className="mt-10 lg:mt-[44px]" aria-labelledby={`h-${k}`}>
                <div className="mb-6 flex items-center justify-between gap-4 lg:mb-10">
                  <h2 id={`h-${k}`} className="flex items-baseline gap-2.5 text-[22px] font-medium text-rd-navy lg:text-[32px]">
                    {k === "hada" ? "Hada Labo Tokyo" : t(`rd.brands.${k}.name`)}
                    <span className="text-[13px] font-normal text-rd-muted lg:text-[15px]">{countLabel(t, list.length)}</span>
                  </h2>
                  <Link href={`/${lang}/brand/${BRANDS[k].id}/`} prefetch={false} className="shrink-0 text-[15px] font-medium text-rd-blue underline underline-offset-4 hover:text-rd-navy">
                    {t("rd.collection.viewAll")}
                  </Link>
                </div>
                <Grid products={list} />
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
