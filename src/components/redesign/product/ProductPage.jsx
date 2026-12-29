"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { m, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import { BRAND_BY_ID } from "../brands";
import { Breadcrumb, ProductCard, Stars, Modal, CloseButton, fmt } from "../shared";
import { RdButton, RoundIconButton } from "../ui";
import { Reveal, useReveal } from "../motion";
import { useCart, Qty } from "../cart/Cart";
import { useBuy } from "../buy/BuyFlow";
import WriteReview from "./WriteReview";

const R = "/redesign";
const isPath = (s) => typeof s === "string" && /^(https?:|\/|\.\/)/.test(s);
const plain = (html = "") => String(html).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const videoSrc = (v) => (typeof v === "string" ? v : v?.url || v?.video || v?.link || v?.path || "");
const videoThumb = (v, fb) => (typeof v === "string" ? fb : v?.thumbnail || v?.poster || v?.image || fb);

function Icon({ icon, className = "size-6", light = false }) {
  if (isPath(icon)) return <img src={icon} alt="" aria-hidden="true" className={`${className} ${light ? "" : ""}`} />;
  return <i className={`pi ${icon || "pi-check"} ${light ? "text-white" : "text-rd-ink"}`} style={{ fontSize: 20 }} aria-hidden="true" />;
}

export function Eyebrow({ children }) {
  return <p className="text-[12px] text-rd-blue">{children}</p>;
}

function useIsDesktop() {
  const [d, setD] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setD(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
}

/* ---------- Gallery ---------- */
function Gallery({ images, name }) {
  const { t, lang } = useTranslation();
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const thumbs = useRef(null);
  const n = images.length;
  const go = (d) => setI((v) => (v + d + n) % n);
  useEffect(() => {
    const el = thumbs.current?.children?.[i];
    if (el && thumbs.current) {
      const box = thumbs.current;
      const left = el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2;
      box.scrollTo({ left, behavior: "smooth" });
    }
  }, [i]);
  const rtl = lang === "ar";
  return (
    <div className="flex flex-col gap-4 lg:gap-8">
      <div className="relative -mx-5 h-[370px] overflow-hidden bg-rd-soft sm:mx-0 sm:rounded-[32px] lg:h-[480px]">
        <div
          className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${(rtl ? 1 : -1) * i * 100}%)` }}
        >
          {images.map((src, k) => (
            <button key={k} type="button" onClick={() => setZoom(true)} className="relative h-full w-full shrink-0 cursor-zoom-in" aria-label={t("rd.product.zoom")}>
              <img src={src} alt={k === 0 ? name : fmt(t("rd.product.image"), { n: k + 1 })} className="absolute inset-[6%] size-[88%] object-contain" />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setZoom(true)} className="absolute bottom-4 end-4 flex size-10 items-center justify-center rounded-[10px] bg-black/10 backdrop-blur transition-colors hover:bg-black/20" aria-label={t("rd.product.zoom")}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="#11191f" strokeWidth="1.6" /><path d="M16 16l4 4M11 8.5v5M8.5 11h5" stroke="#11191f" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
      {n > 1 && (
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go(-1)} aria-label={t("rd.product.prevImage")} className="hidden size-7 shrink-0 items-center justify-center rounded-full bg-white transition-colors hover:bg-rd-soft sm:flex">
            <img src={`${R}/product/arr-l.svg`} alt="" className="rd-flip size-5 rotate-180" />
          </button>
          <ul ref={thumbs} className="flex min-w-0 flex-1 gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] sm:justify-between">
            {images.map((src, k) => (
              <li key={k} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={fmt(t("rd.product.image"), { n: k + 1 })}
                  aria-current={k === i}
                  className={`relative block h-[95px] w-[104px] overflow-hidden rounded-[16px] border-2 transition-colors lg:h-[107px] lg:w-[110px] ${k === i ? "border-rd-ink" : "border-transparent hover:border-rd-line"}`}
                >
                  <img src={src} alt="" className="absolute inset-0 size-full object-contain" />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => go(1)} aria-label={t("rd.product.nextImage")} className="hidden size-7 shrink-0 items-center justify-center rounded-full bg-rd-blue transition-colors hover:bg-rd-blue-dark sm:flex">
            <img src={`${R}/product/arr-r-white.svg`} alt="" className="rd-flip size-5" />
          </button>
        </div>
      )}
      <Modal open={zoom} onClose={() => setZoom(false)} label={name} className="max-w-[900px]">
        <div className="relative rounded-[24px] bg-white p-4">
          <CloseButton onClick={() => setZoom(false)} label={t("rd.review.close")} className="absolute end-4 top-4 z-10" />
          <img src={images[i]} alt={name} className="mx-auto max-h-[80vh] w-auto object-contain" />
        </div>
      </Modal>
    </div>
  );
}

/* ---------- Accordion ---------- */
export function Accordion({ title, html, size = "lg", icon = "plus", divider = false }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={divider ? "border-b border-[#dedede]" : ""}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 py-[18px] text-start ${size === "lg" ? "text-[16px] font-medium text-rd-ink lg:text-[20px]" : "text-[17px] text-black lg:text-[20px]"}`}
      >
        <span>{title}</span>
        {icon === "plus" ? (
          <span className="relative size-5 shrink-0" aria-hidden="true">
            <span className="absolute inset-x-[3px] top-1/2 h-[1.5px] -translate-y-1/2 bg-rd-ink" />
            <span className={`absolute inset-y-[3px] start-1/2 w-[1.5px] -translate-x-1/2 bg-rd-ink transition-transform duration-300 ${open ? "scale-y-0" : ""}`} />
          </span>
        ) : (
          <img src={`${R}/product/faq-chev.svg`} alt="" aria-hidden="true" className={`size-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        )}
      </button>
      <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          <div className="rd-prose pb-5 text-[15px] leading-[1.7] text-rd-muted lg:text-[16px]" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Videos ---------- */
function Videos({ videos, fallback }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(null);
  if (!videos.length) return null;
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-[24px] text-rd-ink lg:text-[30px]">{t("rd.product.seeAction")}</h2>
      <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
        {videos.map((v, k) => (
          <li key={k} className="shrink-0">
            <button type="button" onClick={() => setOpen(v)} aria-label={t("rd.product.playVideo")} className="group relative block h-[193px] w-[121px] overflow-hidden rounded-[16px]">
              <img src={videoThumb(v, fallback)} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <img src={`${R}/product/play.svg`} alt="" className="absolute left-1/2 top-1/2 size-[50px] -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-110" />
            </button>
          </li>
        ))}
      </ul>
      <Modal open={!!open} onClose={() => setOpen(null)} label={t("rd.product.seeAction")} className="max-w-[420px]">
        <div className="relative overflow-hidden rounded-[20px] bg-black">
          <CloseButton onClick={() => setOpen(null)} label={t("rd.review.close")} className="absolute end-3 top-3 z-10" />
          {open && videoSrc(open) ? (
            <video src={videoSrc(open)} controls autoPlay playsInline className="aspect-[9/16] w-full" />
          ) : (
            <img src={videoThumb(open, fallback)} alt="" className="aspect-[9/16] w-full object-cover" />
          )}
        </div>
      </Modal>
    </div>
  );
}

/* ---------- Why you'll love it ---------- */
function LoveIt({ items, bg }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.55], reduce ? [1, 1] : [1.25, 1]);
  const [head, show] = useReveal(0.3);
  if (!items.length) return null;
  return (
    <section ref={ref} className="relative overflow-hidden py-16 lg:py-[100px]">
      <m.div className="absolute inset-0" style={{ scale }}>
        <img src={bg || `${R}/product/love-bg.webp`} alt="" className="size-full object-cover" />
      </m.div>
      <div className="absolute inset-0 bg-black/20" />
      <div className="rd-container relative">
        <h2 ref={head} className="text-center text-[32px] font-medium text-white lg:text-[48px]" style={{ opacity: show ? 1 : 0, transform: show ? "none" : "translateY(24px)", transition: "all .9s cubic-bezier(.22,1,.36,1)" }}>
          {t("rd.product.love")}
        </h2>
        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:mt-[60px] lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
          {items.map((it, k) => (
            <li
              key={it.id || k}
              className="w-[82%] shrink-0 snap-start rounded-[16px] border border-white/10 bg-black/35 px-6 py-8 backdrop-blur-[14px] lg:w-auto"
              style={{ opacity: show ? 1 : 0, transform: show ? "none" : "translateY(40px)", transition: `all .9s cubic-bezier(.22,1,.36,1) ${0.15 + k * 0.1}s` }}
            >
              <span className="flex h-[42px] items-start"><Icon icon={it.icon} light className="size-8" /></span>
              <h3 className="mt-4 font-[family-name:var(--font-fraunces)] text-[20px] font-semibold italic text-white">{it.title}</h3>
              <p className="mt-4 text-[16px] leading-[1.5] text-[#f0ecec]">{it.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Areas ---------- */
function Areas({ items, note }) {
  const { t } = useTranslation();
  if (!items.length) return null;
  return (
    <section className="bg-rd-soft py-16 lg:py-[100px]">
      <div className="rd-container">
        <Eyebrow>{t("rd.product.areasEyebrow")}</Eyebrow>
        <h2 className="mt-1 text-[28px] font-medium text-rd-ink lg:text-[48px]">{t("rd.product.areas")}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-[60px] lg:grid-cols-4">
          {items.map((a, k) => (
            <Reveal as="li" key={a.id || k} delay={k * 0.07} className="group relative h-[222px] overflow-hidden rounded-[16px] sm:h-[300px]">
              {a.image && <img src={a.image} alt={a.title} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[39%] to-black/70 to-[82%]" />
              <p className="absolute bottom-[22px] start-4 text-[17px] font-medium text-white sm:bottom-[26px] sm:start-6 sm:text-[20px]">{a.title}</p>
            </Reveal>
          ))}
        </ul>
        {note && (
          <Reveal className="mt-8 flex items-start gap-2.5 lg:mt-[60px] lg:justify-center">
            <span className="mt-1 h-7 w-2 shrink-0 rounded-[2px] bg-rd-red lg:h-9" />
            <p className="text-[17px] text-rd-ink lg:text-[24px]">{note}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */
function HowItWorks({ steps }) {
  const { t } = useTranslation();
  if (!steps.length) return null;
  return (
    <section className="py-16 lg:py-[100px]">
      <div className="rd-container">
        <Eyebrow>{t("rd.product.howEyebrow")}</Eyebrow>
        <h2 className="mt-1 text-[28px] font-medium text-rd-ink lg:text-[48px]">{t("rd.product.how")}</h2>
        {/* Mobile: steps as a list, then the photos in a swipeable row */}
        <ol className="mt-6 flex flex-col gap-4 lg:hidden">
          {steps.map((s, k) => (
            <li key={s.id || k} className="flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-fraunces)] text-[22px] leading-none text-rd-blue">{s.step || k + 1}-</span>
              <span className="text-[15px] leading-[1.5] text-rd-muted">{s.title ? <strong className="font-medium text-rd-ink">{s.title} </strong> : null}{s.description}</span>
            </li>
          ))}
        </ol>
        <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 [scrollbar-width:none] lg:hidden">
          {steps.filter((s) => s.image).map((s, k) => (
            <li key={s.id || k} className={`relative h-[220px] w-[56%] shrink-0 snap-start overflow-hidden rounded-[16px] ${s.fit === "contain" ? "bg-[#fafafa]" : ""}`}>
              <img src={s.image} alt={s.title || ""} loading="lazy" className={`absolute inset-0 size-full ${s.fit === "contain" ? "object-contain p-6" : "object-cover"}`} />
              {s.fit !== "contain" && <div className="absolute inset-0 bg-black/20" />}
            </li>
          ))}
        </ul>
        <ol className="mt-[60px] hidden grid-cols-4 gap-6 lg:grid">
          {steps.map((s, k) => (
            <Reveal as="li" key={s.id || k} delay={k * 0.08} className="flex flex-col gap-6">
              {s.image && (
                <div className={`relative h-[270px] overflow-hidden rounded-[16px] ${s.fit === "contain" ? "bg-[#fafafa]" : ""}`}>
                  <img src={s.image} alt={s.title || ""} loading="lazy" className={`absolute inset-0 size-full ${s.fit === "contain" ? "object-contain p-8" : "object-cover"}`} />
                  {s.fit !== "contain" && <div className="absolute inset-0 bg-black/20" />}
                </div>
              )}
              <div className="flex flex-col gap-2">
                <span className="font-[family-name:var(--font-fraunces)] text-[32px] leading-none text-rd-blue">{s.step || k + 1}-</span>
                {s.title && <h3 className="text-[18px] font-medium text-rd-ink">{s.title}</h3>}
                <p className="text-[20px] leading-[1.5] text-rd-muted">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Reviews ---------- */
function Reviews({ reviews, onWrite }) {
  const { t } = useTranslation();
  const [page, setPage] = useState(0);
  const total = reviews.length;
  const avg = total ? reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0) / total : 0;
  const rows = [5, 4, 3, 2, 1].map((st) => {
    const c = reviews.filter((r) => Math.round(Number(r.rating) || 0) === st).length;
    return { st, c, pct: total ? (c / total) * 100 : 0 };
  });
  const per = useIsDesktop() ? 3 : 1;
  const pages = Math.max(1, Math.ceil(total / per));
  const view = reviews.slice(page * per, page * per + per);
  return (
    <section className="py-16 lg:py-[100px]">
      <div className="rd-container flex flex-col items-center">
        <h2 className="text-center text-[30px] font-medium capitalize text-rd-ink lg:text-[48px]">{t("rd.product.reviews")}</h2>
        {total > 0 ? (
          <>
            <div className="mt-8 flex items-center gap-2">
              <Stars value={avg} size={18} />
              <span className="text-[18px] text-rd-ink">{fmt(t("rd.product.outOf"), { n: avg.toFixed(2) })}</span>
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {rows.map((r) => (
                <li key={r.st} className="flex items-center gap-2.5 pt-2">
                  <Stars value={r.st} size={14} />
                  <span className="relative h-2 w-[160px] overflow-hidden rounded-full bg-[#d9d9d9] sm:w-[200px]">
                    <span className="absolute inset-y-0 start-0 rounded-full bg-[#ff7221]" style={{ width: `${r.pct}%`, opacity: r.st === 5 ? 1 : 0.85 }} />
                  </span>
                  <span className="w-5 text-[18px] text-rd-ink">{r.c}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-6 text-center text-[16px] text-rd-muted">{t("rd.product.noReviews")}</p>
        )}
        <button type="button" onClick={onWrite} className="mt-4 h-12 rounded-full border-[1.5px] border-rd-ink px-9 text-[16px] text-rd-ink transition-colors hover:bg-rd-ink hover:text-white">
          {t("rd.product.writeReview")}
        </button>
        {total > 0 && (
          <>
            <AnimatePresence mode="wait">
              <m.ul
                key={page}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
                className="mt-10 grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:px-5"
              >
                {view.map((r, k) => (
                  <li key={r.id || k} className="flex flex-col gap-4 rounded-[24px] border border-rd-line p-8">
                    <Stars value={Number(r.rating) || 0} size={16} />
                    <p className="text-[16px] leading-[1.5] text-rd-muted">“{String(r.comment || "").replace(/^["“]|["”]$/g, "")}”</p>
                    <div className="mt-2 flex items-center gap-3">
                      {r.image ? (
                        <img src={r.image} alt="" className="size-10 rounded-full object-cover" />
                      ) : (
                        <img src={`${R}/product/avatar.svg`} alt="" className="size-10" />
                      )}
                      <div>
                        <p className="text-[16px] text-rd-ink">{r.user_name}</p>
                        {r.user_job_title && <p className="text-[14px] text-rd-muted">{r.user_job_title}</p>}
                      </div>
                    </div>
                  </li>
                ))}
              </m.ul>
            </AnimatePresence>
            {pages > 1 && (
              <div className="mt-11 flex gap-1.5">
                {Array.from({ length: pages }).map((_, k) => (
                  <button key={k} type="button" onClick={() => setPage(k)} aria-label={`${k + 1}`} className={`size-2 rounded-full transition-colors ${k === page ? "bg-rd-blue" : "bg-[#dce8f4] hover:bg-rd-steel"}`} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq({ faqs, image }) {
  const { t } = useTranslation();
  if (!faqs.length) return null;
  return (
    <section className="bg-[#f9f9f9] py-16 lg:py-[100px]">
      <div className="rd-container grid items-center gap-10 lg:grid-cols-[1fr_560px] lg:gap-20">
        <div>
          <Eyebrow>{t("rd.product.faqEyebrow")}</Eyebrow>
          <h2 className="mt-1 text-[30px] text-rd-ink lg:whitespace-nowrap lg:text-[48px]">{t("rd.product.faq")}</h2>
          <div className="mt-8 flex flex-col gap-4 lg:mt-10 lg:gap-8">
            {faqs.map((f, k) => <Accordion key={f.id || k} title={f.question} html={f.answer} size="md" icon="chev" divider />)}
          </div>
        </div>
        <Reveal className="relative hidden aspect-square overflow-hidden rounded-[24px] lg:block">
          <img src={image || `${R}/product/faq-img.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Discover more ---------- */
function More({ products, brandName }) {
  const { t } = useTranslation();
  const rail = useRef(null);
  if (!products.length) return null;
  const go = (d) => rail.current?.scrollBy({ left: d * 360 * (document.dir === "rtl" ? -1 : 1), behavior: "smooth" });
  return (
    <section className="py-16 lg:py-[100px]">
      <div className="rd-container">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>{t("rd.product.moreEyebrow")}</Eyebrow>
            <h2 className="mt-1 text-[30px] text-rd-ink lg:text-[48px]">{fmt(t("rd.product.more"), { brand: brandName })}</h2>
          </div>
          <div className="hidden gap-3 md:flex">
            <RoundIconButton dir="prev" label={t("rd.common.prev")} onClick={() => go(-1)} />
            <RoundIconButton dir="next" label={t("rd.common.next")} onClick={() => go(1)} />
          </div>
        </div>
        <ul ref={rail} className="rd-rail -mx-5 mt-10 gap-6 px-5 md:mx-0 md:px-0 lg:mt-[60px]">
          {products.map((p, k) => (
            <li key={p.slug || p.id} className="w-[46%] shrink-0 sm:w-[40%] lg:w-[340px]">
              <ProductCard p={p} highlight={k === 0} plain />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
export default function ProductPage({ data }) {
  const { t, lang } = useTranslation();
  const { openBuy } = useBuy();
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const [writing, setWriting] = useState(false);
  const product = useMemo(() => data?.product || {}, [data]);
  const faqs = data?.faqs || [];
  const related = (data?.relatedProducts || []).filter((p) => p.slug !== product.slug && String(p.id) !== String(product.id));
  const brand = BRAND_BY_ID[String(product.brand_id || product.brand?.id)];
  const brandName = brand ? (brand.key === "hada" ? "Hada Labo Tokyo" : t(`rd.brands.${brand.key}.name`)) : product.brand?.name || "";

  const images = useMemo(() => {
    const list = (product.images?.length ? product.images : [product.main_image, product.thumbnail]).filter(Boolean);
    return list.length ? list : [product.thumbnail].filter(Boolean);
  }, [product]);
  const features = product.features || [];
  const steps = [...(product.how_it_works || [])].sort((a, b) => (a.step || 0) - (b.step || 0));
  const reviews = product.reviews || [];
  const hasVideos = (product.videos || []).length > 0;
  const details = product.details || `<p>${t("rd.product.detailsSoon")}</p>`;
  const returns = product.returns_and_exchanges || `<p>${t("rd.product.returnsDefault")}</p>`;
  const desc = product.short_description || plain(product.description) || (brand ? t(`rd.brands.${brand.key}.long`) : "");

  const crumbs = [{ label: t("rd.crumbs.home"), href: `/${lang}/` }];
  if (brand) crumbs.push({ label: brandName, href: `/${lang}/brand/${brand.id}/` });
  crumbs.push({ label: product.name });

  return (
    <div className="pt-6 lg:pt-[22px]">
      <section className="rd-container">
        <Breadcrumb items={crumbs} className="lg:ps-4" />
        <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-[45px] lg:grid-cols-[597px_minmax(0,1fr)] lg:gap-[60px] [&>*]:min-w-0">
          <div className="flex flex-col gap-4 lg:gap-8">
            <Gallery images={images} name={product.name} />
            <div className={`hidden flex-col gap-4 ${hasVideos ? "lg:flex" : ""}`}>
              <Accordion title={t("rd.product.details")} html={details} />
              <Accordion title={t("rd.product.returns")} html={returns} />
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-10">
            <div className="flex flex-col gap-8">
              <Reveal className="flex flex-col gap-5" y={16}>
                <h1 className="text-[22px] font-semibold capitalize leading-[1.5] text-black lg:text-[32px]">{product.name}</h1>
                {desc && <p className="text-[16px] leading-[1.55] text-rd-muted lg:text-[18px]">{desc}</p>}
              </Reveal>
              {features.length > 0 && (
                <ul className="grid grid-cols-3 gap-2 sm:gap-3">
                  {features.map((f, k) => (
                    <Reveal as="li" key={f.id || k} delay={k * 0.05} y={14} className="flex flex-col items-center justify-center gap-3 rounded-[16px] bg-rd-soft px-2 py-3 text-center">
                      <span className="flex size-[38px] items-center justify-center rounded-full border-[0.3px] border-rd-ink">
                        <Icon icon={f.icon} className="size-6" />
                      </span>
                      <span className="text-[12px] leading-[1.3] text-rd-ink sm:text-[16px]">{f.title}</span>
                    </Reveal>
                  ))}
                </ul>
              )}
              <div className="flex items-center gap-2 sm:gap-3">
                <Qty value={qty} onChange={(n) => setQty(Math.max(1, n))} t={t} className="h-12! shrink-0 gap-2.5! px-2.5! sm:h-14! sm:gap-4! sm:px-4!" />
                <RdButton
                  onClick={() => add({ ...product, thumbnail: product.thumbnail || images[0] }, qty)}
                  variant="outlineBlue" arrow={false}
                  className="h-12 min-w-0 flex-1 px-3! text-[15px] font-normal! sm:h-14 sm:text-[16px] lg:text-[18px]"
                >
                  <span className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.6 8H6.1" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="9.5" cy="19.5" r="1.3" fill="currentColor" /><circle cx="17" cy="19.5" r="1.3" fill="currentColor" /></svg>
                    {t("rd.product.addToCart")}
                  </span>
                </RdButton>
                <RdButton onClick={() => openBuy(product)} arrow={false} className="h-12 min-w-0 flex-1 px-3! text-[15px] font-normal! sm:h-14 sm:text-[16px] lg:text-[18px]">
                  {t("rd.product.shopNow")}
                </RdButton>
              </div>
            </div>
            <Videos videos={product.videos || []} fallback={images[0]} />
            <div className={`flex flex-col ${hasVideos ? "lg:hidden" : "lg:gap-4"}`}>
              <Accordion title={t("rd.product.details")} html={details} />
              <Accordion title={t("rd.product.returns")} html={returns} />
            </div>
          </div>
        </div>
      </section>

      <div className="mt-16 lg:mt-[145px]">
        <LoveIt items={product.benefits?.items || []} bg={product.benefits?.background_image} />
        <Areas items={product.suitable_areas || []} note={product.suitable_areas_note} />
        <HowItWorks steps={steps} />
        <Reviews reviews={reviews} onWrite={() => setWriting(true)} />
        <Faq faqs={faqs} image={product.faq_image} />
        <More products={related} brandName={brandName} />
      </div>

      <WriteReview open={writing} onClose={() => setWriting(false)} product={product} />
    </div>
  );
}
