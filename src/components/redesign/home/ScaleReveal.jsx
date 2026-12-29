"use client";
import React, { useRef } from "react";
import { m, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Image block that starts as a smaller rounded card and opens to full width
 * as it scrolls into view (Figma prototype: Family film / Every day, every body).
 */
export default function ScaleReveal({ children, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i * 1.4}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  return (
    <div ref={ref} className={`overflow-hidden ${className || "relative"}`}>
      <m.div className="absolute inset-0" style={reduce ? undefined : { clipPath }}>
        <m.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
          {children}
        </m.div>
      </m.div>
    </div>
  );
}
