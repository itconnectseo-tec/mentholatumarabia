"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { BRAND_BY_ID } from "./brands";
import { RdButton } from "./ui";

const R = "/redesign";

/** Replace {name} placeholders in a translated string. */
export const fmt = (s = "", vars = {}) =>
  String(s).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));

export const productHref = (lang, p) => `/${lang}/product/${p.slug}/`;

export function Breadcrumb({ items = [], className = "" }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-[14px] lg:text-[15px] ${className}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-2">
              {it.href && !last ? (
                <Link href={it.href} prefetch={false} className="text-rd-ink transition-colors hover:text-rd-blue">
                  {it.label}
                </Link>
              ) : (
                <span className={last ? "font-medium text-rd-ink" : "text-rd-ink"} aria-current={last ? "page" : undefined}>
                  {it.label}
                </span>
              )}
              {!last && (
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="rd-flip shrink-0 text-rd-ink">
                  <path d="M6 3.5l4.5 4.5L6 12.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Product card used in the store, brand pages and "Discover more". */
export function ProductCard({ p, highlight = false, imgClass = "", plain = false }) {
  const { t, lang } = useTranslation();
  const b = BRAND_BY_ID[String(p.brand_id)];
  const href = productHref(lang, p);
  return (
    <article className="group/card flex h-full flex-col">
      <Link
        href={href}
        prefetch={false}
        className={`relative block overflow-hidden rounded-[16px] lg:rounded-[24px] ${plain ? "aspect-[340/300]" : "aspect-[292/300] bg-rd-soft"}`}
        aria-label={p.name}
      >
        <img
          src={p.thumbnail}
          alt={p.name}
          loading="lazy"
          className={`absolute object-contain ${plain ? "inset-[6%] size-[88%]" : "inset-[9%] size-[82%]"} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.07] ${imgClass}`}
        />
      </Link>
      {b && (
        <p className="mt-4 text-[12px] lg:mt-6 lg:text-[14px]" style={{ color: "#e4242c" }}>
          {t(`rd.brands.${b.key}.name`)}
        </p>
      )}
      <h3 className="mt-1 text-[14px] font-medium leading-[1.45] text-rd-navy lg:mt-2 lg:text-[18px] lg:leading-[1.5]">
        <Link href={href} prefetch={false} className="hover:text-rd-blue">{p.name}</Link>
      </h3>
      {p.subtitle && <p className="mt-1 text-[14px] text-rd-muted">{p.subtitle}</p>}
      <div className="mt-auto pt-3 lg:pt-5">
        <RdButton
          href={href}
          variant={highlight ? "solid" : "line"}
          color={highlight ? "#5394c0" : undefined}
          fillColor="#01417a"
          size="md"
          className={`h-9! px-3! text-[13px]! lg:h-10! lg:px-5! lg:text-[14px]! ${highlight ? "w-full justify-between! font-normal!" : ""}`}
        >
          {t("rd.collection.shopNow")}
        </RdButton>
      </div>
    </article>
  );
}

/** Round flag for a Where-to-buy country code (ksa, uae, …). */
export function Flag({ code, size = 22, variant = "chip", className = "" }) {
  const file = variant === "big" ? `fc-${code}` : `fm-${code}`;
  return (
    <img
      src={`${R}/wtb/${file}.svg`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`shrink-0 rounded-full ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function Stars({ value = 0, size = 16, color = "#ff7221", empty = "#d9d9d9" }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <svg viewBox="0 0 24 24" width={size} height={size} className="absolute inset-0" aria-hidden="true">
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill="none" stroke={fill > 0 ? color : empty} strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
                <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill={color} />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Accessible modal shell: backdrop, Escape to close, scroll lock. */
export function Modal({ open, onClose, children, label, className = "", align = "center" }) {
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose?.(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      className={`fixed inset-0 z-[200] flex justify-center overflow-y-auto bg-[#1c2733]/60 p-4 backdrop-blur-[2px] ${
        align === "bottom" ? "items-end sm:items-center" : "items-start sm:items-center"
      }`}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <div className={`rd-pop relative my-auto w-full ${className}`}>{children}</div>
    </div>
  );
}

export function CloseButton({ onClick, label = "Close", className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      autoFocus
      className={`flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f1f4f8] text-rd-navy transition-colors hover:bg-rd-line ${className}`}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
    </button>
  );
}

/** Dashboard rich text, made safe to wrap on small screens. Content pasted
 *  into the dashboard editor often joins every word with non-breaking spaces
 *  (&nbsp;), so a whole paragraph becomes one unbreakable line that runs off
 *  the screen and gets cut on phones. Those become ordinary spaces here, and
 *  pasted fixed widths / nowrap styles are dropped. */
export function cleanHtml(html) {
  return String(html || "")
    .replace(/&nbsp;|&#160;|&#xa0;|\u00a0/gi, " ")
    .replace(/(?<![\w-])(white-space|width|min-width)\s*:\s*[^;"]+;?/gi, "");
}
