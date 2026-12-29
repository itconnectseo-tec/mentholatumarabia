"use client";
import Link from "next/link";
import { MaskText, useReveal } from "./motion";

const R = "/redesign";

export function Arrow({ color = "white", size = 16, className = "" }) {
  const src =
    color === "white" ? `${R}/arrow-white.svg`
    : color === "navy" ? `${R}/arrow-navy.svg`
    : color === "red" ? `${R}/arrow-red.svg`
    : color === "blue" ? `${R}/icon-arrow.svg`
    : `${R}/arrow-dark.svg`;
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`rd-flip shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/**
 * Pill button / link matching the Figma "Button" component set.
 * variant: primary | ghostWhite | outlineNavy | outlineBlue | line | solid
 */
export function RdButton({
  href,
  onClick,
  children,
  variant = "primary",
  color,
  size = "lg",
  arrow = true,
  className = "",
  external = false,
  fillColor,
  ...rest
}) {
  const h = size === "lg" ? "h-12 px-7 text-[15px]" : "h-10 px-5 text-[14px]";
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rd-blue";

  let styles = "";
  let style = undefined;
  let arrowColor = "white";
  let fill = "#01417a";
  let hoverText = "";
  switch (variant) {
    case "ghostWhite":
      styles = "border border-white text-white";
      fill = "#ffffff"; hoverText = "group-hover:text-rd-navy";
      break;
    case "outlineNavy":
      styles = "border border-rd-navy text-rd-navy";
      fill = "#01203c"; hoverText = "group-hover:text-white"; arrowColor = "navy";
      break;
    case "outlineBlue":
      styles = "border border-rd-blue text-rd-blue";
      fill = "#035cab"; hoverText = "group-hover:text-white"; arrowColor = "blue";
      break;
    case "line":
      styles = "w-full justify-between! border border-rd-navy text-rd-ink font-normal! hover:border-rd-steel";
      fill = "#5394c0"; hoverText = "group-hover:text-white"; arrowColor = "dark";
      break;
    case "solid":
      styles = "text-white";
      style = { backgroundColor: color };
      fill = fillColor || "rgba(0,0,0,0.22)";
      break;
    default:
      styles = "bg-rd-blue text-white";
  }
  const invertArrow = ["ghostWhite", "outlineNavy", "outlineBlue", "line"].includes(variant);
  const arrowHover = variant === "ghostWhite"
    ? "transition-[filter] duration-300 group-hover:brightness-0"
    : invertArrow ? "transition-[filter] duration-300 group-hover:brightness-0 group-hover:invert" : "";

  const content = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 start-0 w-0 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
        style={{ backgroundColor: fill }}
      />
      <span className={`relative transition-colors duration-300 ${hoverText}`}>{children}</span>
      {arrow && (
        <Arrow color={arrowColor} className={`relative transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${arrowHover}`} />
      )}
    </>
  );

  const cls = `${base} ${h} ${styles} ${className}`;
  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style} {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} prefetch={false} className={cls} style={style} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} style={style} {...rest}>
      {content}
    </button>
  );
}

export function SectionHead({ eyebrow, title, as: Tag = "h2", center = false, className = "" }) {
  const [ref, show] = useReveal(0.4);
  return (
    <div ref={ref} className={`flex flex-col gap-2.5 ${center ? "items-center text-center" : ""} ${className}`}>
      <p className="rd-eyebrow" style={{ opacity: show ? 1 : 0, transition: "opacity .6s ease" }}>{eyebrow}</p>
      <MaskText as={Tag} className="rd-h2 pb-1" show={show} delay={0.08}>{title}</MaskText>
    </div>
  );
}

export function RoundIconButton({ onClick, label, dir = "next", disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-rd-navy transition-colors hover:bg-rd-navy disabled:opacity-30 disabled:hover:bg-transparent group"
    >
      <img
        src={dir === "next" ? `${R}/chev-r.svg` : `${R}/chev-l.svg`}
        alt=""
        aria-hidden="true"
        className="rd-flip size-4 group-hover:brightness-0 group-hover:invert group-disabled:filter-none"
      />
    </button>
  );
}

export const stripQuotes = (s = "") => s.replace(/^[\s"“”']+|[\s"“”']+$/g, "");
