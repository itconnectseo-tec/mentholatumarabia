"use client";
/* Shopping list ("cart") from the Figma cart drawer, toast and cart page.
 * Nothing is sold on this site: checkout opens the country picker and the
 * retailers for that country, like "Shop now". Kept in localStorage. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useTranslation } from "@/context/LanguageContext";
import { useBuy } from "../buy/BuyFlow";
import { BRAND_BY_ID } from "../brands";
import { fmt, productHref } from "../shared";

const KEY = "rd_cart";
const CartContext = createContext(null);
export const useCart = () =>
  useContext(CartContext) || { items: [], count: 0, add: () => {}, setQty: () => {}, remove: () => {}, openDrawer: () => {}, checkout: () => {} };

const EMPTY = [];
let memory = "[]"; // used when storage is off
let cacheRaw = null;
let cache = EMPTY;
const rawNow = () => {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
};
const snapshot = () => {
  const raw = rawNow();
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    try {
      const v = JSON.parse(raw);
      cache = Array.isArray(v) ? v : EMPTY;
    } catch {
      cache = EMPTY;
    }
  }
  return cache;
};
const subscribe = (cb) => {
  window.addEventListener("storage", cb);
  window.addEventListener("rd-cart", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("rd-cart", cb);
  };
};
const write = (items) => {
  memory = JSON.stringify(items);
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    /* storage can be off */
  }
  window.dispatchEvent(new Event("rd-cart"));
};

export function brandLabel(t, brandId) {
  const b = BRAND_BY_ID[String(brandId)];
  if (!b) return "";
  return b.key === "hada" ? "Hada Labo Tokyo" : t(`rd.brands.${b.key}.name`);
}

export function Qty({ value, onChange, t, className = "" }) {
  return (
    <div className={`inline-flex h-10 items-center gap-4 rounded-full border border-[#d3dae1] px-3 ${className}`}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={t("rd.cart.less")} className="text-rd-ink disabled:text-[#c5ced8]">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
      <span className="w-4 text-center text-[15px] text-rd-ink" aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} aria-label={t("rd.cart.more")} className="text-rd-ink">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}

export function CartItem({ it, big = false, onNavigate }) {
  const { t, lang } = useTranslation();
  const { setQty, remove } = useCart();
  return (
    <li className={`flex gap-4 border-b border-rd-line ${big ? "py-6 lg:gap-5" : "py-5"}`}>
      <Link href={productHref(lang, it)} prefetch={false} onClick={onNavigate} className={`shrink-0 rounded-[12px] bg-[#fafafa] p-2 ${big ? "size-[84px]" : "size-[80px]"}`}>
        <img src={it.thumbnail} alt="" className="size-full object-contain" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-[13px] text-rd-red">{brandLabel(t, it.brand_id)}</p>
        <Link href={productHref(lang, it)} prefetch={false} onClick={onNavigate} className="mt-0.5 text-[16px] font-medium leading-[1.35] text-rd-navy hover:text-rd-blue">{it.name}</Link>
        <div className="mt-3 flex items-center justify-between gap-3">
          <Qty value={it.qty} onChange={(n) => setQty(it.slug, n)} t={t} />
          <button type="button" onClick={() => remove(it.slug)} className="text-[13px] text-rd-muted underline underline-offset-2 hover:text-rd-red">{t("rd.cart.remove")}</button>
        </div>
      </div>
    </li>
  );
}

function Drawer({ open, onClose }) {
  const { t, lang } = useTranslation();
  const { items, count, checkout } = useCart();
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  const rtl = lang === "ar";
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[120]" role="dialog" aria-modal="true" aria-label={t("rd.cart.title")}>
          <m.button type="button" aria-label={t("rd.cart.close")} onClick={onClose} className="absolute inset-0 bg-rd-navy/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <m.aside
            initial={{ x: rtl ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: rtl ? "-100%" : "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 end-0 flex w-full max-w-[440px] flex-col bg-white shadow-[-20px_0_60px_rgba(1,32,60,0.12)]"
          >
            <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-rd-line px-6">
              <h2 className="flex items-center gap-2.5 text-[22px] font-medium text-rd-navy">
                {t("rd.cart.title")}
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-rd-sky text-[12px] font-semibold text-rd-blue">{count}</span>
              </h2>
              <button type="button" onClick={onClose} aria-label={t("rd.cart.close")} className="flex size-9 items-center justify-center text-rd-ink">
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </button>
            </div>
            <p className="mx-6 mt-4 rounded-[12px] bg-rd-sky px-3.5 py-3 text-[14px] text-rd-ink">{t("rd.cart.note")}</p>
            {items.length ? (
              <ul className="mt-2 flex-1 overflow-y-auto px-6">
                {items.map((it) => <CartItem key={it.slug} it={it} onNavigate={onClose} />)}
              </ul>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <p className="text-[16px] text-rd-muted">{t("rd.cart.empty")}</p>
                <Link href={`/${lang}/shop/`} prefetch={false} onClick={onClose} className="rounded-full bg-rd-blue px-6 py-3 text-[15px] text-white">{t("rd.cart.browse")}</Link>
              </div>
            )}
            {items.length > 0 && (
              <div className="shrink-0 border-t border-rd-line px-6 pb-6 pt-5">
                <div className="flex justify-between text-[16px] text-rd-navy"><span>{t("rd.cart.items")}</span><b className="font-semibold">{count}</b></div>
                <p className="mt-2 text-[13px] leading-[1.5] text-rd-muted">{t("rd.cart.redirect")}</p>
                <button type="button" onClick={() => { onClose(); checkout(); }} className="mt-4 h-12 w-full rounded-full bg-rd-blue text-[16px] font-medium text-white transition-colors hover:bg-rd-navy">{t("rd.cart.checkout")}</button>
                <div className="mt-3 flex justify-center gap-6 text-[14px] text-rd-blue">
                  <button type="button" onClick={onClose} className="underline underline-offset-2">{t("rd.cart.continue")}</button>
                  <Link href={`/${lang}/cart/`} prefetch={false} onClick={onClose} className="underline underline-offset-2">{t("rd.cart.viewCart")}</Link>
                </div>
              </div>
            )}
          </m.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function Toast({ item, onClose, onView, onCheckout }) {
  const { t } = useTranslation();
  useEffect(() => {
    if (!item) return;
    const id = setTimeout(onClose, 4500);
    return () => clearTimeout(id);
  }, [item, onClose]);
  return (
    <AnimatePresence>
      {item && (
        <m.div
          key={item.key}
          role="status"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="fixed end-4 top-[80px] z-[110] flex w-[calc(100%-32px)] max-w-[380px] items-center gap-3 overflow-hidden rounded-[16px] border border-[#e3e8ee] bg-white p-3 pb-3.5 shadow-[0_18px_40px_-16px_rgba(1,32,60,0.22)] lg:end-4 lg:top-[84px]"
        >
          <span className="size-14 shrink-0 rounded-[12px] bg-[#fafafa] p-1"><img src={item.thumbnail} alt="" className="size-full object-contain" /></span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[#1a8a4a]">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#1a8a4a" /><path d="M4.5 8.2l2.3 2.3 4.7-4.7" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {t("rd.cart.added")}
            </p>
            <p className="truncate text-[14px] text-rd-navy">{item.name}</p>
            <div className="mt-1 flex gap-3.5 text-[13px] font-medium text-rd-blue">
              <button type="button" onClick={onView} className="underline underline-offset-2">{t("rd.cart.viewCart")}</button>
              <button type="button" onClick={onCheckout} className="underline underline-offset-2">{t("rd.cart.checkoutShort")}</button>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label={t("rd.cart.close")} className="self-start p-1 text-rd-ink">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
          <m.span className="absolute bottom-0 start-0 h-[3px] w-full origin-left bg-gradient-to-r from-rd-blue to-rd-red rtl:origin-right" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: 4.5, ease: "linear" }} />
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function CartProvider({ children }) {
  const { t } = useTranslation();
  const { openBuy } = useBuy();
  const items = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState(null);

  const update = useCallback((fn) => write(fn(snapshot())), []);

  const add = useCallback(
    (p, qty = 1) => {
      if (!p?.slug) return;
      update((prev) => {
        const found = prev.find((x) => x.slug === p.slug);
        if (found) return prev.map((x) => (x.slug === p.slug ? { ...x, qty: x.qty + qty } : x));
        return [...prev, { slug: p.slug, id: p.id, name: p.name, brand_id: p.brand_id || p.brand?.id, thumbnail: p.thumbnail || p.images?.[0], countries: p.countries, qty }];
      });
      setToast({ key: Date.now(), name: p.name, thumbnail: p.thumbnail || p.images?.[0] });
    },
    [update],
  );
  const setQty = useCallback((slug, n) => update((prev) => prev.map((x) => (x.slug === slug ? { ...x, qty: Math.max(1, n) } : x))), [update]);
  const remove = useCallback((slug) => update((prev) => prev.filter((x) => x.slug !== slug)), [update]);
  const count = items.reduce((s, x) => s + x.qty, 0);
  const checkout = useCallback(() => {
    if (!items.length) return;
    const one = items.length === 1 ? items[0] : null;
    openBuy(one || { name: fmt(t("rd.cart.yourItems"), { n: count }), brand_id: items[0].brand_id, countries: [] });
  }, [items, count, openBuy, t]);
  const closeToast = useCallback(() => setToast(null), []);
  const closeDrawer = useCallback(() => setDrawer(false), []);

  const value = useMemo(() => ({ items, count, add, setQty, remove, checkout, openDrawer: () => setDrawer(true) }), [items, count, add, setQty, remove, checkout]);
  return (
    <CartContext.Provider value={value}>
      {children}
      <Toast item={toast} onClose={closeToast} onView={() => { setToast(null); setDrawer(true); }} onCheckout={() => { setToast(null); checkout(); }} />
      <Drawer open={drawer} onClose={closeDrawer} />
    </CartContext.Provider>
  );
}

/* /cart page (Figma "Cart — Desktop / Mobile") */
export function CartPage() {
  const { t, lang } = useTranslation();
  const { items, count, checkout } = useCart();
  return (
    <div className="rd-container pb-20 pt-6 lg:pb-[120px]">
      <nav aria-label="Breadcrumb" className="text-[14px] text-rd-ink">
        <Link href={`/${lang}/`} prefetch={false} className="hover:text-rd-blue">{t("rd.crumbs.home")}</Link>
        <span className="mx-2 text-rd-muted rd-flip inline-block">›</span>
        <span className="font-medium">{t("rd.cart.crumb")}</span>
      </nav>
      <h1 className="mt-8 flex items-center gap-4 text-[36px] font-medium text-rd-navy lg:mt-12 lg:text-[52px]">
        {t("rd.cart.title")}
        <span className="rounded-full bg-rd-sky px-3.5 py-1.5 text-[14px] font-medium text-rd-blue">{fmt(t("rd.cart.nItems"), { n: count })}</span>
      </h1>
      {items.length ? (
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
          <ul className="border-t border-rd-line">{items.map((it) => <CartItem key={it.slug} it={it} big />)}</ul>
          <aside className="h-fit rounded-[24px] bg-rd-sky p-6 lg:p-8">
            <h2 className="text-[22px] font-medium text-rd-navy">{t("rd.cart.summary")}</h2>
            <div className="mt-5 flex justify-between text-[16px] text-rd-navy"><span>{t("rd.cart.items")}</span><b className="font-semibold">{count}</b></div>
            <p className="mt-4 text-[14px] leading-[1.6] text-rd-muted">{t("rd.cart.note")} {t("rd.cart.redirect")}</p>
            <button type="button" onClick={checkout} className="mt-5 h-12 w-full rounded-full bg-rd-blue text-[16px] font-medium text-white transition-colors hover:bg-rd-navy">{t("rd.cart.checkout")}</button>
            <Link href={`/${lang}/shop/`} prefetch={false} className="mt-4 inline-block text-[15px] text-rd-blue underline underline-offset-2">{t("rd.cart.continue")}</Link>
          </aside>
        </div>
      ) : (
        <div className="mt-10 rounded-[24px] bg-rd-sky px-6 py-16 text-center">
          <p className="text-[17px] text-rd-muted">{t("rd.cart.empty")}</p>
          <Link href={`/${lang}/shop/`} prefetch={false} className="mt-5 inline-flex rounded-full bg-rd-blue px-7 py-3.5 text-[15px] text-white">{t("rd.cart.browse")}</Link>
        </div>
      )}
    </div>
  );
}
