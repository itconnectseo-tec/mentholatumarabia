"use client";
// Site-wide "step by step" entrance, as in the Figma prototype: inside every
// section, the heading comes in first, then each card, step, question or row
// one after another as the section scrolls into view.
//
// It works on the rendered page, so every page gets it without each component
// opting in. It only adds data attributes and a CSS variable (never classes),
// so React re-renders never undo it. Parts that already animate themselves
// (inline opacity/transform, framer-motion), sections marked data-rv-skip,
// and anything already on screen when the page loads are left alone, so there
// is no flash and no fight with the hero, the brand deck or the blink test.
// With "reduce motion" on, it does nothing.
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const MAX_STEP = 7; // long lists don't keep the last items waiting

function animatesItself(el) {
  const s = el.getAttribute("style") || "";
  return /opacity|transform|translate/.test(s);
}

function blocked(el, root) {
  for (let n = el; n && n !== root.parentElement; n = n.parentElement) {
    if (n.hasAttribute("data-rv-skip") || animatesItself(n)) return true;
  }
  return false;
}

// A list is an element whose children repeat: 2+ in a grid or a rail, or 3+
// siblings of the same kind in a flex row/column (cards, steps, questions).
function isList(el) {
  const kids = [...el.children].filter((k) => k.offsetParent !== null || getComputedStyle(k).position === "fixed");
  if (kids.length < 2) return false;
  const cs = getComputedStyle(el);
  if (el.classList.contains("rd-rail")) return true;
  if (cs.display.includes("grid")) return true;
  if (cs.display.includes("flex") && kids.length >= 3) {
    const sig = (k) => k.tagName + "|" + (k.className || "").toString().split(" ").slice(0, 3).join(" ");
    const first = sig(kids[0]);
    return kids.filter((k) => sig(k) === first).length >= Math.ceil(kids.length * 0.66);
  }
  return false;
}

function collect(section) {
  const out = [];
  const taken = new Set();
  const inTaken = (el) => { for (let n = el; n && n !== section; n = n.parentElement) if (taken.has(n)) return true; return false; };

  // Headings with their small kicker above and intro line below.
  section.querySelectorAll("h1, h2").forEach((h) => {
    if (inTaken(h)) return;
    const prev = h.previousElementSibling, next = h.nextElementSibling;
    if (prev && prev.tagName === "P" && prev.textContent.length < 60) { out.push(prev); taken.add(prev); }
    out.push(h); taken.add(h);
    if (next && next.tagName === "P") { out.push(next); taken.add(next); }
  });

  // Repeating items, outermost list only.
  section.querySelectorAll("div, ul, ol, dl").forEach((el) => {
    if (inTaken(el) || !isList(el)) return;
    // a grid of one big block per column (e.g. image | text) is layout, not a list
    const kids = [...el.children];
    const looksLikeLayout = kids.length === 2 && kids.some((k) => k.querySelector("h1, h2"));
    if (looksLikeLayout) return;
    kids.forEach((k) => { if (!inTaken(k)) { out.push(k); taken.add(k); } });
  });

  // Keep page order so steps go top-to-bottom, start-to-end.
  return out.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
}

export default function AutoReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll("[data-rv]:not([data-rv-in])").forEach((el) => el.setAttribute("data-rv-in", ""));
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });

    const scan = () => {
      const main = document.querySelector("main");
      if (!main) return;
      main.querySelectorAll("section, [data-rv-root]").forEach((section) => {
        if (section.hasAttribute("data-rv-done") || section.hasAttribute("data-rv-skip")) return;
        if (section.parentElement?.closest("[data-rv-done]")) return; // nested section: parent handles it
        const r = section.getBoundingClientRect();
        if (r.height === 0) return; // not rendered yet; try again on the next change
        section.setAttribute("data-rv-done", "");
        if (r.top < window.innerHeight * 0.9) return; // already on screen: no hide, no flash
        let i = 0;
        collect(section).forEach((el) => {
          if (blocked(el, section)) return;
          el.style.setProperty("--rv-i", String(Math.min(i++, MAX_STEP)));
          el.setAttribute("data-rv", "");
        });
        if (i) io.observe(section);
      });
    };

    scan();
    let t;
    const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 120); });
    mo.observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
    // safety: never leave anything hidden if the observer misses it
    const failsafe = () => document.querySelectorAll("[data-rv]:not([data-rv-in])").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-rv-in", "");
    });
    window.addEventListener("scroll", failsafe, { passive: true });
    return () => { io.disconnect(); mo.disconnect(); clearTimeout(t); window.removeEventListener("scroll", failsafe); };
  }, [pathname]);

  return null;
}
