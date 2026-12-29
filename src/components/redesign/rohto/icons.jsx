/* Line icons for the Rohto pages (24px grid, stroke = currentColor). */
const P = {
  camera: <><path d="M14.5 4h-5L7.5 6.5H4.5a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2V8.5a2 2 0 0 0-2-2h-3L14.5 4z" /><circle cx="12" cy="13" r="3.5" /></>,
  lock: <><rect x="4.5" y="11" width="15" height="10" rx="2" /><path d="M8 11V7.5a4 4 0 0 1 8 0V11" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  sparkle: <><path d="M10 3.5l1.6 4.4 4.4 1.6-4.4 1.6L10 15.5l-1.6-4.4L4 9.5l4.4-1.6L10 3.5z" /><path d="M18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2-2.2-.8 2.2-.8L18 14z" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  shield: <><path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.3-7.5 9.5-4.3-1.2-7.5-5-7.5-9.5V6L12 3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chevron: <path d="M9 5.5l6.5 6.5L9 18.5" />,
  down: <path d="M5.5 9l6.5 6.5L18.5 9" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  refresh: <><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 4v4.5h-4.5" /></>,
  question: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" /><path d="M12 17.2v.1" /></>,
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" /></>,
  glasses: <><circle cx="6.5" cy="14" r="3.5" /><circle cx="17.5" cy="14" r="3.5" /><path d="M10 14h4M3 13l1.5-5M21 13l-1.5-5" /></>,
  alert: <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.3v.2" /></>,
  bag: <><path d="M5.5 8h13l-1 12.5h-11L5.5 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>,
  blink: <><path d="M3 10c2.5 3.5 5.5 5 9 5s6.5-1.5 9-5" /><path d="M5 13.5l-1.5 2M9 15l-.7 2.4M15 15l.7 2.4M19 13.5l1.5 2" /></>,
};

export function Ico({ name, size = 20, className = "", strokeWidth = 1.6 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      {P[name]}
    </svg>
  );
}

/** Filled round tick used in checklists. */
export function Tick({ color = "#1f9d55", size = 22, warn = false }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full" style={{ width: size, height: size, backgroundColor: warn ? "#f6c344" : color }}>
      {warn ? (
        <Ico name="glasses" size={size * 0.62} strokeWidth={2.2} className="text-[#5b4300]" />
      ) : (
        <Ico name="check" size={size * 0.62} strokeWidth={2.6} className="text-white" />
      )}
    </span>
  );
}
