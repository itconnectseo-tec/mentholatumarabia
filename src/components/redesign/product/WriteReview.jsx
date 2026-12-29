"use client";
import { useState } from "react";
import { useTranslation } from "@/context/LanguageContext";
import { submitReview } from "@/services/mainService";
import { Modal, fmt } from "../shared";

const MAX_TEXT = 2000;
const MAX_PHOTOS = 5;
const EMPTY = { rating: 0, text: "", name: "", email: "", job: "", video: null, photos: [] };

function Star({ on, onClick, label }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="p-0.5 transition-transform hover:scale-110">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.1l-5.7 3.2 1.2-6.4-4.7-4.4 6.4-.8z" fill={on ? "#e4242c" : "none"} stroke="#e4242c" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2 text-[15px] text-rd-ink">
      {label}
      {children}
    </label>
  );
}

const input = "h-[38px] rounded-[6px] border border-[#9a9a9a] px-3 text-[15px] outline-none focus:border-rd-blue";

export default function WriteReview({ open, onClose, product }) {
  const { t } = useTranslation();
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const valid = f.rating > 0 && f.text.trim() && f.name.trim() && /\S+@\S+\.\S+/.test(f.email);

  const close = () => { onClose(); setTimeout(() => { setF(EMPTY); setState("idle"); }, 300); };

  const submit = async (e) => {
    e.preventDefault();
    if (!valid || state === "sending") return;
    setState("sending");
    try {
      const fd = new FormData();
      fd.append("type", product?.id ? "product" : "general");
      if (product?.id) fd.append("product_id", product.id);
      fd.append("rating", f.rating);
      fd.append("comment", f.text);
      fd.append("user_name", f.name);
      fd.append("user_email", f.email);
      fd.append("user_job_title", f.job);
      if (f.video) fd.append("video[]", f.video);
      f.photos.forEach((p) => fd.append("image[]", p));
      await submitReview(fd);
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <Modal open={open} onClose={close} label={t("rd.product.writeReview")} className="max-w-[462px]">
      <form onSubmit={submit} className="flex flex-col gap-5 rounded-[8px] bg-white p-5">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-[20px] font-semibold leading-[1.3] text-rd-ink">{fmt(t("rd.review.title"), { name: product?.name || "" })}</h2>
          <button type="button" onClick={close} aria-label={t("rd.review.close")} autoFocus className="shrink-0 p-1">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#707070" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>

        {state === "done" ? (
          <p className="rounded-[8px] bg-[#e8f5ee] p-4 text-[15px] leading-[1.6] text-[#1e7a46]">{t("rd.review.thanks")}</p>
        ) : (
          <>
            <div>
              <p className="text-[15px] text-rd-ink">{t("rd.review.rating")}</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="flex">
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} on={n <= f.rating} onClick={() => set("rating", n)} label={`${n}`} />)}
                </span>
                <span className="text-[14px] text-rd-muted">{t("rd.review.tap")}</span>
              </div>
            </div>
            <Field label={t("rd.review.your")}>
              <span className="relative">
                <textarea
                  value={f.text}
                  maxLength={MAX_TEXT}
                  onChange={(e) => set("text", e.target.value)}
                  placeholder={t("rd.review.placeholder")}
                  className="h-[120px] w-full resize-none rounded-[6px] border border-[#9a9a9a] p-3 text-[15px] outline-none focus:border-rd-blue"
                />
                <span className="absolute bottom-2 end-3 text-[12px] text-rd-muted">{f.text.length}/{MAX_TEXT}</span>
              </span>
            </Field>
            <div className="flex items-center gap-2">
              <label className="flex h-[93px] w-[95px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[6px] border border-dashed border-[#9a9a9a] text-center text-[12px] text-rd-ink hover:border-rd-blue">
                <span className="text-[22px] leading-none">+</span>{t("rd.review.addVideo")}<span>{f.video ? 1 : 0}/1</span>
                <input type="file" accept="video/*" className="hidden" onChange={(e) => set("video", e.target.files?.[0] || null)} disabled={!!f.photos.length} />
              </label>
              <span className="text-[12px] text-rd-ink">{t("rd.review.or")}</span>
              <label className="flex h-[93px] w-[95px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[6px] border border-dashed border-[#9a9a9a] text-center text-[12px] text-rd-ink hover:border-rd-blue">
                <span className="text-[22px] leading-none">+</span>{t("rd.review.addPhoto")}<span>{f.photos.length}/{MAX_PHOTOS}</span>
                <input type="file" accept="image/*" multiple className="hidden" disabled={!!f.video || f.photos.length >= MAX_PHOTOS}
                       onChange={(e) => set("photos", [...f.photos, ...Array.from(e.target.files || [])].slice(0, MAX_PHOTOS))} />
              </label>
            </div>
            <Field label={t("rd.review.name")}><input className={input} value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" /></Field>
            <Field label={t("rd.review.email")}><input type="email" className={input} value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" /></Field>
            <Field label={t("rd.review.job")}><input className={input} value={f.job} onChange={(e) => set("job", e.target.value)} autoComplete="organization-title" /></Field>
            {state === "error" && <p className="text-[14px] text-rd-red">{t("rd.review.error")}</p>}
            <button
              type="submit"
              disabled={!valid || state === "sending"}
              className="h-10 rounded-[6px] bg-rd-blue text-[15px] font-medium text-white transition-colors hover:bg-rd-blue-dark disabled:bg-[#b2cfe6]"
            >
              {state === "sending" ? t("rd.review.sending") : t("rd.review.submit")}
            </button>
          </>
        )}
      </form>
    </Modal>
  );
}
