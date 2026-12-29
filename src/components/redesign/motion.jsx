"use client";
import React, { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// Observes an unclipped wrapper so clip/transform on children never blocks detection.
export function useReveal(amount = 0.25) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  const reduce = useReducedMotion();
  return [ref, reduce || inView];
}

/** Text that slides up from behind a mask (Figma "TitleMask"). */
export function MaskText({ children, as: Tag = "span", className = "", delay = 0, show }) {
  return (
    <Tag className={`block overflow-hidden ${className}`}>
      <span
        className="block"
        style={{
          transform: show ? "translateY(0)" : "translateY(105%)",
          transition: `transform 0.9s ${EASE} ${delay}s`,
        }}
      >
        {children}
      </span>
    </Tag>
  );
}

/** Fade + rise when scrolled into view. */
export function Reveal({ children, className = "", delay = 0, y = 28, as: Tag = "div", amount = 0.2 }) {
  const [ref, show] = useReveal(amount);
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "none" : `translateY(${y}px)`,
        transition: `opacity 0.8s ${EASE} ${delay}s, transform 0.8s ${EASE} ${delay}s`,
      }}
    >
      {children}
    </Tag>
  );
}

/** Words light up one after another (Figma "Science & heritage" steps). */
export function WordReveal({ parts, className = "" }) {
  const [ref, show] = useReveal(0.35);
  let i = 0;
  return (
    <p ref={ref} className={className}>
      {parts.map((part, k) => {
        if (part.node) {
          const d = i++ * 0.045;
          return (
            <span key={k} className="inline-block align-middle" style={{
              opacity: show ? 1 : 0, transform: show ? "scale(1)" : "scale(0.6)",
              transition: `opacity .6s ${EASE} ${d}s, transform .6s ${EASE} ${d}s`,
            }}>{part.node}{" "}</span>
          );
        }
        return part.text.split(/\s+/).filter(Boolean).map((w, j) => {
          const d = i++ * 0.045;
          return (
            <span key={`${k}-${j}`} className={part.accent ? "text-rd-blue" : ""} style={{
              opacity: show ? 1 : 0.12, transition: `opacity .5s ease ${d}s`,
            }}>{w}{" "}</span>
          );
        });
      })}
    </p>
  );
}
