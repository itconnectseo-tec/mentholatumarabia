"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { useBuy } from "../buy/BuyFlow";
import { fmt } from "../shared";
import { Ico, Tick } from "./icons";
import { useRohtoCopy, bucketFor, BUCKET_STYLE, ROHTO_PRODUCTS } from "./copy";

const R = "/redesign/rohto";
const LOGO = "https://cdn.mentholatumarabia.com/images/imgs/muk_logo.webp";
const TEST_SECONDS = 10;
const RESULT_ACCENT = { dry: "#5b2a86", mild: "#c2185b", fine: "#5b2a86" };

/* Which numbered step a screen belongs to (1–4). */
const STEP_OF = { camera: 1, position: 2, error: 2, quiz: 2, blink: 3, analysing: 4, result: 4 };

function Steps({ c, step }) {
  const n = STEP_OF[step];
  return (
    <ol className="hidden items-center gap-2 md:flex">
      {c.stepNames.map((name, i) => {
        const done = i + 1 <= n;
        const cur = i + 1 === n;
        return (
          <li key={name} className="flex items-center gap-2">
            {i > 0 && <span className={`h-[1.5px] w-7 ${done ? "bg-rd-navy" : "bg-[#d3dae1]"}`} />}
            <span className={`inline-flex size-[26px] items-center justify-center rounded-full text-[12px] font-semibold ${done ? "bg-rd-navy text-white" : "bg-[#e3e8ee] text-[#707070]"}`}>{i + 1}</span>
            <span className={`text-[13px] ${cur ? "font-semibold text-rd-navy" : done ? "text-rd-navy" : "text-[#8a949e]"}`}>{name}</span>
          </li>
        );
      })}
    </ol>
  );
}

function MobileSteps({ c, step }) {
  const n = STEP_OF[step];
  return (
    <div className="px-4 pt-3 md:hidden">
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => <span key={i} className={`h-1 rounded-full ${i <= n ? "bg-rd-navy" : "bg-[#d3dae1]"}`} />)}
      </div>
      <p className="mt-2 text-[12px] text-rd-muted">{fmt(c.stepOf, { n })}</p>
    </div>
  );
}

/* The camera window: live video when we have a stream, the placeholder photo otherwise. */
function Viewport({ stream, chip, chipTone = "dark", oval = "frame", children, onTap, c }) {
  const attach = useCallback(
    (el) => {
      if (el && stream && el.srcObject !== stream) {
        el.srcObject = stream;
        el.play().catch(() => {});
      }
    },
    [stream]
  );
  return (
    <div
      className={`relative aspect-[408/460] w-full overflow-hidden rounded-[20px] bg-[#1c2733] md:aspect-[720/560] md:rounded-[24px] ${onTap ? "cursor-pointer" : ""}`}
      onClick={onTap}
    >
      {stream ? (
        <video ref={attach} muted playsInline autoPlay className="absolute inset-0 size-full -scale-x-100 object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,#2c3d50_0%,#18222e_70%)]">
          <svg viewBox="0 0 200 240" className="h-[58%] w-auto text-white/15" aria-hidden="true">
            <ellipse cx="100" cy="92" rx="52" ry="64" fill="currentColor" />
            <path d="M14 240c6-52 42-82 86-82s80 30 86 82z" fill="currentColor" />
          </svg>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/35" />
      {/* corner frame */}
      <div className="pointer-events-none absolute inset-3 rounded-[16px] border border-white/25 md:inset-[14px]" />
      {oval === "frame" && (
        <div className="pointer-events-none absolute left-1/2 top-[48%] h-[44%] w-[34%] -translate-x-1/2 -translate-y-1/2">
          {["start-0 top-0 border-s-2 border-t-2 rounded-ss-[18px]", "end-0 top-0 border-e-2 border-t-2 rounded-se-[18px]", "start-0 bottom-0 border-s-2 border-b-2 rounded-es-[18px]", "end-0 bottom-0 border-e-2 border-b-2 rounded-ee-[18px]"].map((p) => (
            <span key={p} className={`absolute size-9 border-white/80 ${p}`} />
          ))}
        </div>
      )}
      {oval === "oval" && <div className="pointer-events-none absolute left-1/2 top-[48%] h-[60%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/70 bg-white/10" />}
      {oval === "dashed" && <div className="pointer-events-none absolute left-1/2 top-[52%] h-[24%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-dashed border-[#f2c14e]/80" />}
      {chip && (
        <div className="absolute inset-x-0 top-5 flex justify-center px-4 md:top-7">
          <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] text-white backdrop-blur md:text-[22px] ${chipTone === "light" ? "bg-white/25" : "bg-black/45"}`}>{chip}</span>
        </div>
      )}
      {children}
      <p className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5 px-4 text-center text-[10px] text-white/75 md:bottom-4 md:text-[12px]">
        <Ico name="lock" size={11} />
        {c.processed}
      </p>
    </div>
  );
}

function PrimaryBtn({ children, onClick, icon, className = "" }) {
  return (
    <button type="button" onClick={onClick} className={`inline-flex h-[56px] items-center justify-center gap-3 rounded-full bg-rd-navy px-7 text-[16px] font-medium text-white transition-colors hover:bg-rd-blue ${className}`}>
      {icon && <Ico name={icon} size={20} />}
      {children}
    </button>
  );
}

function LinkBtn({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 text-start text-[14px] font-medium text-rd-blue hover:underline">
      <Ico name="question" size={18} />
      {children}
    </button>
  );
}

function Ring({ value, size = 150, stroke = 9, children }) {
  const r = (size - stroke) / 2;
  const len = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e3e8ee" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#035cab" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - Math.min(1, value))} style={{ transition: "stroke-dashoffset 120ms linear" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

/* ---------- Result ---------- */
function Result({ c, lang, bucket, blinkAt, fromQuiz, onRetake, onClose }) {
  const { openBuy } = useBuy();
  const s = BUCKET_STYLE[bucket];
  const g = c.guides[bucket];
  const res = c.results[bucket];
  const accent = RESULT_ACCENT[bucket];
  const product = s.product ? ROHTO_PRODUCTS[s.product] : null;
  const badge = fromQuiz ? c.quizBadge : fmt(res.badge, { s: blinkAt });
  return (
    <div className="rd-container py-6 md:py-12">
      <div className="grid gap-8 lg:grid-cols-[560px_minmax(0,1fr)] lg:gap-16">
        <div className="relative flex aspect-[408/380] items-center justify-center overflow-hidden rounded-[24px] lg:aspect-[560/640]" style={{ backgroundColor: s.stage }}>
          <span className="absolute start-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-medium lg:start-6 lg:top-6" style={{ color: accent }}>
            <Ico name="sparkle" size={16} />
            {c.yourMatch}
          </span>
          <img src={s.image} alt={g.name} className={`rd-pop object-contain drop-shadow-[0_24px_30px_rgba(1,32,60,0.22)] ${bucket === "fine" ? "w-[96%] max-w-none" : "h-[62%] w-auto"}`} />
          <span className="absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-medium text-white lg:bottom-6 lg:text-[14px]" style={{ backgroundColor: accent }}>
            <Ico name="blink" size={16} />
            {badge}
          </span>
        </div>

        <div className="lg:pt-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: accent }}>{c.matchKicker}</p>
          <h1 className="mt-2 text-[32px] leading-[1.15] text-rd-navy lg:text-[52px]">{g.name}</h1>
          <p className="mt-2 text-[16px] text-rd-muted lg:text-[18px]">{g.sign}</p>

          <div className="mt-6 rounded-[20px] bg-[#f6f8fb] p-5 lg:p-6">
            {fromQuiz ? (
              <>
                <p className="text-[13px] text-rd-muted">{c.basedOn}</p>
                <p className="mt-2 text-[16px] font-medium text-rd-navy">{c.basedOnLine}: {g.sign}</p>
              </>
            ) : (
              <>
                <p className="text-[13px] text-rd-muted">{c.yourFirstBlink}</p>
                <p className="mt-1 flex items-baseline gap-3 text-rd-navy">
                  <span className="text-[40px] font-medium leading-none">{blinkAt}</span>
                  <span className="text-[15px] font-medium">{c.intoTest}</span>
                </p>
              </>
            )}
            <span className="mt-4 inline-block rounded-full bg-white px-3 py-1.5 text-[13px]" style={{ color: accent }}>
              <span dir="ltr">{g.range}</span> {c.secondsWord} {c.arrow} {g.sign}
            </span>
          </div>

          <h2 className="mt-8 text-[18px] font-semibold text-rd-navy">{c.whatMeans}</h2>
          <p className="mt-2 text-[15px] leading-[1.65] text-rd-muted">{res.means}</p>
          <h2 className="mt-6 text-[18px] font-semibold text-rd-navy">{fmt(c.why, { name: g.name })}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {res.why.map((w) => (
              <li key={w} className="flex gap-3 text-[15px] leading-[1.55] text-rd-ink">
                <span className="mt-0.5 inline-flex size-[19px] shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
                  <Ico name="check" size={12} strokeWidth={3} className="text-white" />
                </span>
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-[12px] bg-[#f6f8fb] px-4 py-3 text-[13px] leading-[1.6] text-rd-muted">
            <b className="me-2 text-rd-navy">{c.tipLabel}</b>
            {c.tip}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {product ? (
              <PrimaryBtn icon="bag" onClick={() => openBuy(product)}>{res.buy}</PrimaryBtn>
            ) : (
              <Link href={`/${lang}/brand/27/`} prefetch={false} onClick={onClose} className="inline-flex h-[56px] items-center justify-center gap-3 rounded-full bg-rd-navy px-7 text-[16px] font-medium text-white hover:bg-rd-blue">
                <Ico name="bag" size={20} />
                {res.buy}
              </Link>
            )}
            <button type="button" onClick={onRetake} className="inline-flex h-[56px] items-center justify-center gap-3 rounded-full border border-[#bfd3e6] bg-white px-7 text-[16px] font-medium text-rd-navy hover:border-rd-navy">
              <Ico name="refresh" size={20} />
              {c.retake}
            </button>
          </div>
        </div>
      </div>

      <h2 className="mt-12 text-[18px] font-semibold text-rd-navy lg:text-[20px]">{c.others}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.others.map((slug) => {
          const p = ROHTO_PRODUCTS[slug];
          return (
            <li key={slug}>
              <Link href={`/${lang}/product/${slug}/`} prefetch={false} onClick={onClose} className="group flex items-center gap-4 rounded-[16px] border border-rd-line bg-white p-4 transition-colors hover:border-rd-steel">
                <img src={p.thumbnail} alt="" className="size-[64px] shrink-0 rounded-[10px] bg-rd-soft object-contain" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] font-medium text-rd-navy">{p.name}</span>
                  <span className="mt-1 block text-[13px] leading-[1.45] text-rd-muted">{c.otherLines[slug]}</span>
                </span>
                <Ico name="chevron" size={18} className="rd-flip text-rd-navy transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-[12px] text-rd-muted">{c.disclaimer}</p>
    </div>
  );
}

/* ---------- Quiz (no camera) ---------- */
function Quiz({ c, onDone, onBack }) {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const q = c.quiz[i];
  const pick = (k) => {
    const next = [...answers.slice(0, i), k];
    setAnswers(next);
    if (i < c.quiz.length - 1) setTimeout(() => setI(i + 1), 220);
  };
  const done = answers.length === c.quiz.length;
  const finish = () => {
    // 0 = most dryness, 2 = least. Total 0–6.
    const dryness = answers.reduce((sum, k) => sum + (2 - k), 0);
    onDone(dryness >= 4 ? "dry" : dryness >= 2 ? "mild" : "fine");
  };
  return (
    <div className="mx-auto w-full max-w-[640px] px-4 py-6 md:py-14">
      <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-rd-blue">{c.quizTitle} · {i + 1}/{c.quiz.length}</p>
      <h1 className="mt-3 text-[24px] leading-[1.3] text-rd-navy md:text-[32px]">{q.q}</h1>
      <p className="mt-2 text-[14px] text-rd-muted">{c.quizLead}</p>
      <div className="mt-6 flex flex-col gap-3">
        {q.o.map((o, k) => {
          const on = answers[i] === k;
          return (
            <button key={o} type="button" onClick={() => pick(k)} aria-pressed={on} className={`flex items-center justify-between rounded-[14px] border bg-white px-5 py-4 text-start text-[16px] transition-colors ${on ? "border-rd-navy text-rd-navy" : "border-rd-line text-rd-ink hover:border-rd-steel"}`}>
              {o}
              <span className={`inline-flex size-5 items-center justify-center rounded-full border ${on ? "border-rd-navy bg-rd-navy" : "border-[#c5ced8]"}`}>
                {on && <Ico name="check" size={12} strokeWidth={3} className="text-white" />}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-8 flex items-center justify-between gap-4">
        <button type="button" onClick={() => (i === 0 ? onBack() : setI(i - 1))} className="text-[15px] font-medium text-rd-navy hover:underline">{c.back}</button>
        {done && i === c.quiz.length - 1 ? (
          <PrimaryBtn icon="sparkle" onClick={finish}>{c.seeResult}</PrimaryBtn>
        ) : (
          <button type="button" disabled={answers[i] === undefined} onClick={() => setI(i + 1)} className="h-12 rounded-full bg-rd-navy px-7 text-[15px] font-medium text-white disabled:opacity-30">{c.next}</button>
        )}
      </div>
    </div>
  );
}

/* ---------- The flow ---------- */
export default function BlinkTest({ onClose }) {
  const { lang } = useTranslation();
  const c = useRohtoCopy(lang);
  const [step, setStep] = useState("camera");
  const [stream, setStream] = useState(null);
  const [errKind, setErrKind] = useState("camera");
  const [tapMode, setTapMode] = useState(false); // no camera: user times the blink by tapping
  const [elapsed, setElapsed] = useState(0);
  const [blinkAt, setBlinkAt] = useState(null);
  const [quizBucket, setQuizBucket] = useState(null);
  const [analysed, setAnalysed] = useState(0);
  const [light, setLight] = useState(true);
  const streamRef = useRef(null);
  const t0 = useRef(0);
  const blinkRef = useRef(null);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((tr) => tr.stop());
    streamRef.current = null;
    setStream(null);
  }, []);

  const exit = useCallback(() => {
    stopCamera();
    onClose();
  }, [onClose, stopCamera]);

  // lock page scroll, Escape closes, camera stops on unmount
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && exit();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
    };
  }, [exit]);

  const allowCamera = async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("no camera");
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 } }, audio: false });
      streamRef.current = s;
      setStream(s);
      setTapMode(false);
      setStep("position");
    } catch (err) {
      // NotAllowedError: the visitor (or a saved browser setting) said no.
      // SecurityError: the page is shown inside a frame that is not allowed to use the camera.
      // NotFoundError / OverconstrainedError: no usable camera on this device.
      const n = err?.name || "";
      const pol = document.permissionsPolicy || document.featurePolicy;
      const framedOff = window.self !== window.top && pol?.allowsFeature && !pol.allowsFeature("camera");
      if (framedOff) {
        setErrKind("blocked");
        setStep("error");
        return;
      }
      setErrKind(n === "NotFoundError" || n === "OverconstrainedError" || n === "Error" ? "nocam" : n === "SecurityError" ? "blocked" : "denied");
      setStep("error");
    }
  };

  // light check on the live feed while positioning
  useEffect(() => {
    if (step !== "position" || !stream) return;
    const cv = document.createElement("canvas");
    cv.width = 32;
    cv.height = 24;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    const id = setInterval(() => {
      const v = document.querySelector("video");
      if (!v || v.readyState < 2) return;
      ctx.drawImage(v, 0, 0, 32, 24);
      const d = ctx.getImageData(0, 0, 32, 24).data;
      let sum = 0;
      for (let i = 0; i < d.length; i += 4) sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      setLight(sum / (d.length / 4) > 60);
    }, 600);
    return () => clearInterval(id);
  }, [step, stream]);

  const finishBlink = useCallback((s) => {
    if (blinkRef.current !== null) return;
    blinkRef.current = s;
    setBlinkAt(s);
    setTimeout(() => {
      stopCamera();
      setAnalysed(0);
      setStep("analysing");
    }, s >= TEST_SECONDS ? 200 : 900);
  }, [stopCamera]);

  const startTest = () => {
    blinkRef.current = null;
    setBlinkAt(null);
    setElapsed(0);
    t0.current = performance.now();
    setStep("blink");
  };

  // 10-second clock
  useEffect(() => {
    if (step !== "blink") return;
    const id = setInterval(() => {
      const e = (performance.now() - t0.current) / 1000;
      if (blinkRef.current === null) setElapsed(Math.min(TEST_SECONDS, e));
      if (e >= TEST_SECONDS) finishBlink(TEST_SECONDS);
    }, 100);
    return () => clearInterval(id);
  }, [step, finishBlink]);

  const blinkNow = useCallback(() => {
    if (step !== "blink" || blinkRef.current !== null) return;
    const e = (performance.now() - t0.current) / 1000;
    finishBlink(Math.min(TEST_SECONDS, Math.floor(e)));
  }, [step, finishBlink]);

  useEffect(() => {
    if (step !== "blink") return;
    const onKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        blinkNow();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, blinkNow]);

  // analysing → result
  useEffect(() => {
    if (step !== "analysing") return;
    const a = setTimeout(() => setAnalysed(1), 500);
    const b = setTimeout(() => setAnalysed(2), 1100);
    const d = setTimeout(() => setAnalysed(3), 1800);
    const e = setTimeout(() => setStep("result"), 2500);
    return () => [a, b, d, e].forEach(clearTimeout);
  }, [step]);

  const retake = () => {
    stopCamera();
    setQuizBucket(null);
    setBlinkAt(null);
    blinkRef.current = null;
    setStep("camera");
  };

  const tapInstead = () => {
    setTapMode(true);
    setStep("position");
  };

  const restart = () => {
    blinkRef.current = null;
    setBlinkAt(null);
    setStep("position");
  };

  const fromQuiz = quizBucket !== null;
  const bucket = fromQuiz ? quizBucket : bucketFor(blinkAt ?? 0);
  const shown = blinkAt ?? Math.floor(elapsed);
  const twoCol = "rd-container grid gap-6 py-4 md:py-10 lg:grid-cols-[720px_minmax(0,1fr)] lg:items-center lg:gap-10 lg:py-[84px]";

  return (
    <div role="dialog" aria-modal="true" aria-label={c.start} className={`fixed inset-0 z-[150] flex flex-col overflow-y-auto ${step === "result" ? "bg-white" : "bg-[#f6f8fb]"}`}>
      {/* top bar */}
      <header className="sticky top-0 z-10 shrink-0 border-b border-[#e3e8ee] bg-white">
        <div className="rd-container flex h-[60px] items-center justify-between gap-4 md:h-[76px]">
          <img src={LOGO} alt="Mentholatum" className="h-7 w-auto md:h-9" />
          {step !== "result" && <Steps c={c} step={step} />}
          <button type="button" onClick={exit} aria-label={step === "result" ? c.close : c.exit} className="inline-flex size-10 items-center justify-center gap-1.5 rounded-full bg-[#eef1f5] text-rd-navy md:size-auto md:border md:border-[#d3dae1] md:bg-white md:py-2 md:pe-3.5 md:ps-3 md:text-[14px] md:font-medium">
            <Ico name="close" size={18} />
            <span className="hidden md:inline">{step === "result" ? c.close : c.exit}</span>
          </button>
        </div>
      </header>
      {!["result", "analysing"].includes(step) && <MobileSteps c={c} step={step} />}

      <main className="flex-1">
        {step === "camera" && (
          <div className={twoCol}>
            <Viewport c={c} stream={null} mirrorPhoto oval="none" chip={<><Ico name="camera" size={18} />{c.camOff}</>} chipTone="light" />
            <div className="lg:ps-2">
              <span className="hidden size-[62px] items-center justify-center rounded-[20px] bg-rd-navy text-white md:inline-flex"><Ico name="camera" size={30} /></span>
              <h1 className="text-[24px] font-medium text-rd-navy md:mt-8 md:text-[32px]">{c.allowTitle}</h1>
              <p className="mt-2 max-w-[420px] text-[15px] leading-[1.65] text-[#4a5560] md:mt-3 md:text-[16px]">{c.allowLead}</p>
              <ul className="mt-6 flex flex-col gap-4">
                {c.allowPoints.map((p, i) => (
                  <li key={p} className="flex items-center gap-3 text-[15px] text-[#11191f]">
                    <Ico name={["lock", "shield", "clock"][i]} size={20} className="text-rd-blue" />{p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col items-stretch gap-4 md:items-start">
                <PrimaryBtn icon="camera" onClick={allowCamera}>{c.allowBtn}</PrimaryBtn>
                <LinkBtn onClick={() => setStep("quiz")}>{c.noCam}</LinkBtn>
              </div>
            </div>
          </div>
        )}

        {step === "position" && (
          <div className={twoCol}>
            <Viewport c={c} stream={stream} oval="frame" chip={<><span className="size-2.5 rounded-full bg-[#2ecc71]" />{tapMode ? c.camOff : c.camOn}</>} mirrorPhoto={tapMode} />
            <div className="lg:ps-2">
              <p className="hidden text-[12px] font-semibold uppercase tracking-[0.12em] text-rd-blue md:block">{fmt(c.stepOf, { n: 2 })}</p>
              <h1 className="text-[24px] font-medium text-rd-navy md:mt-2 md:text-[32px]">{c.posTitle}</h1>
              <p className="mt-2 max-w-[420px] text-[15px] leading-[1.65] text-[#4a5560] md:text-[16px]">{c.posLead}</p>
              <ul className="mt-5 flex flex-wrap gap-2 md:mt-6 md:max-w-[420px] md:flex-col md:gap-3">
                {c.posChecks.map((p, i) => (
                  <li key={p} className="flex items-center gap-2 rounded-full border border-[#e3e8ee] bg-white px-2.5 py-1.5 text-[13px] text-[#11191f] md:gap-3 md:rounded-[12px] md:px-4 md:py-3.5 md:text-[15px]">
                    <Tick warn={i === 2 || (i === 1 && !light)} size={22} />
                    <span className="md:hidden">{c.posChecksShort[i]}</span>
                    <span className="hidden md:inline">{p}</span>
                  </li>
                ))}
              </ul>
              <PrimaryBtn icon="eye" onClick={startTest} className="mt-7 w-full md:mt-8 md:w-auto">{c.ready}</PrimaryBtn>
              <p className="mt-4 text-center text-[13px] text-rd-muted md:text-start">{c.posTip}</p>
            </div>
          </div>
        )}

        {step === "blink" && (
          <div className={twoCol}>
            <Viewport c={c} stream={stream} oval="oval" mirrorPhoto={tapMode} onTap={blinkNow} chip={<><span className="size-2.5 animate-pulse rounded-full bg-[#ff4b4b]" />{c.rec}</>} chipTone="light">
              {blinkAt !== null && blinkAt < TEST_SECONDS && (
                <span className="rd-pop absolute end-4 top-16 inline-flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-2 text-[14px] font-medium text-white md:top-5">
                  <Ico name="blink" size={16} className="text-[#4ade80]" />
                  {fmt(c.firstBlink, { s: blinkAt })}
                </span>
              )}
            </Viewport>
            <div className="lg:ps-2">
              <div className="flex items-stretch gap-4">
                <Ring value={elapsed / TEST_SECONDS} size={120}>
                  <span className="text-[30px] font-medium leading-none text-rd-navy">{Math.floor(elapsed)}s</span>
                  <span className="mt-1 text-[12px] text-rd-muted">{c.of10}</span>
                </Ring>
                <div className="flex flex-1 flex-col justify-center rounded-[16px] border border-[#e3e8ee] bg-white p-4 md:p-5">
                  <p className="text-[13px] text-rd-muted">{c.firstBlinkAt}</p>
                  <p className="mt-1 text-[44px] font-semibold leading-none text-rd-navy md:text-[52px]">{blinkAt === null ? "—" : `${shown}s`}</p>
                </div>
              </div>
              <h1 className="mt-6 text-[22px] font-medium text-rd-navy md:text-[28px]">{c.keepTitle}</h1>
              <p className="mt-2 max-w-[440px] text-[15px] leading-[1.65] text-[#4a5560]">{c.keepLead}</p>
              <div className="mt-5 rounded-[14px] border border-[#e3e8ee] bg-white px-5 py-4">
                <div className="flex justify-between text-[11px] text-rd-muted"><span>0s</span><span>10s</span></div>
                <div className="relative mt-2 h-1.5 rounded-full bg-[#e3e8ee]">
                  <div className="absolute inset-y-0 start-0 rounded-full bg-rd-blue" style={{ width: `${(elapsed / TEST_SECONDS) * 100}%` }} />
                  <span className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-rd-blue bg-white rtl:translate-x-1/2" style={{ insetInlineStart: `${(elapsed / TEST_SECONDS) * 100}%` }} />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <PrimaryBtn icon="blink" onClick={blinkNow} className="flex-1 md:flex-none">{c.blinked}</PrimaryBtn>
                <button type="button" onClick={restart} className="h-12 rounded-full border border-[#d3dae1] bg-white px-5 text-[14px] font-medium text-rd-navy hover:border-rd-navy">{c.restart}</button>
              </div>
            </div>
          </div>
        )}

        {step === "analysing" && (
          <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
            <div className="w-full max-w-[534px] rounded-[24px] bg-white px-6 py-10 text-center shadow-[0_20px_60px_rgba(1,32,60,0.08)] md:px-14 md:py-12">
              <div className="relative mx-auto size-[88px]">
                <svg viewBox="0 0 88 88" className="absolute inset-0 animate-spin [animation-duration:1.4s]"><circle cx="44" cy="44" r="40" fill="none" stroke="#e3e8ee" strokeWidth="6" /><path d="M44 4a40 40 0 0 1 40 40" fill="none" stroke="#035cab" strokeWidth="6" strokeLinecap="round" /></svg>
                <span className="absolute inset-0 flex items-center justify-center text-rd-blue"><Ico name="eye" size={28} /></span>
              </div>
              <h1 className="mt-6 text-[24px] font-medium text-rd-navy md:whitespace-nowrap md:text-[30px]">{c.matching}</h1>
              <p className="mt-4 text-[15px] text-[#4a5560] md:text-[16px]">{fromQuiz ? c.matchingLeadQuiz : fmt(c.matchingLead, { s: blinkAt })}</p>
              <ul className="mx-auto mt-5 flex w-fit flex-col gap-3 text-start text-[15px]">
                {[fromQuiz ? c.answersLine : c.camTurnedOff, fromQuiz ? c.basedOn : fmt(c.firstBlinkLine, { s: blinkAt }), c.finding].map((line, i) => (
                  <li key={i} className={`flex items-center gap-3 transition-opacity duration-300 ${analysed > i ? "text-[#4a5560]" : "text-rd-navy"}`}>
                    {analysed > i ? <Tick size={20} /> : <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#e3e8ee]"><Ico name="check" size={12} className="text-white" strokeWidth={3} /></span>}
                    <span className={analysed === i ? "font-medium" : ""}>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {step === "error" && (
          <div className={twoCol}>
            <Viewport c={c} stream={null} oval="dashed" chip={<>{errKind === "face" ? c.notDetected : c.camOff}<Ico name="alert" size={20} className="text-[#f2c14e]" /></>} />
            <div className="lg:ps-2">
              <span className="hidden size-[58px] items-center justify-center rounded-[16px] bg-[#fdecec] text-[#c62828] md:inline-flex"><Ico name="alert" size={28} /></span>
              <h1 className="text-[24px] font-medium text-rd-navy md:mt-7 md:text-[32px]">{errKind === "face" ? c.errTitle : c.errCamTitle}</h1>
              <p className="mt-2 max-w-[420px] text-[15px] leading-[1.65] text-[#4a5560] md:text-[16px]">{errKind === "face" ? c.errLead : c.errCam[errKind] || c.errCamLead}</p>
              <ul className="mt-5 flex flex-col gap-3.5">
                {c.errTips.map((p, i) => (
                  <li key={p} className="flex items-center gap-3 text-[15px] text-[#11191f]">
                    <Ico name={["sun", "glasses", "camera"][i]} size={20} className="text-rd-blue" />{p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col items-stretch gap-4 md:items-start">
                <PrimaryBtn icon="refresh" onClick={allowCamera}>{c.tryAgain}</PrimaryBtn>
                <LinkBtn onClick={() => setStep("quiz")}>{c.quizInstead}</LinkBtn>
                <button type="button" onClick={tapInstead} className="text-start text-[13px] text-rd-muted underline-offset-2 hover:underline">
                  {c.tapInstead}
                </button>
              </div>
            </div>
          </div>
        )}

        {step === "quiz" && (
          <Quiz
            c={c}
            onBack={() => setStep("camera")}
            onDone={(b) => {
              setQuizBucket(b);
              setAnalysed(0);
              setStep("analysing");
            }}
          />
        )}

        {step === "result" && <Result c={c} lang={lang} bucket={bucket} blinkAt={blinkAt} fromQuiz={fromQuiz} onRetake={retake} onClose={exit} />}
      </main>
    </div>
  );
}
