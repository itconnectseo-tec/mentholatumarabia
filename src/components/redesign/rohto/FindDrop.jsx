"use client";
import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { Breadcrumb } from "../shared";
import { Accordion, Eyebrow } from "../product/ProductPage";
import { Reveal } from "../motion";
import { Ico } from "./icons";
import { useRohtoCopy, BUCKET_STYLE } from "./copy";
import BlinkTest from "./BlinkTest";

const R = "/redesign/rohto";

function GuideCard({ k, g, c, lang }) {
  const s = BUCKET_STYLE[k];
  const href = s.product ? `/${lang}/product/${s.product}/` : `/${lang}/brand/27/`;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-rd-line bg-white lg:rounded-[24px]">
      <div className="relative flex min-h-[150px] items-center justify-between gap-3 px-5 py-5 lg:h-[250px] lg:px-8 lg:py-0" style={{ backgroundColor: s.soft }}>
        <div className="min-w-0" style={{ color: s.accent }}>
          <p className="flex items-end gap-1.5 font-semibold leading-none">
            <span dir="ltr" className={`whitespace-nowrap tracking-[-0.02em] ${k === "fine" ? "text-[64px] lg:text-[88px]" : "text-[56px] lg:text-[64px]"}`}>{g.range}</span>
            <span className="pb-1 text-[15px] font-medium lg:text-[18px]">{c.sec}</span>
          </p>
          <p className="mt-3 max-w-[170px] text-[13px] leading-[1.5]">{g.sign}</p>
          <div className="mt-2 lg:hidden">
            <p className="text-[17px] font-semibold text-rd-navy">{g.name}</p>
            <p className="mt-1 text-[13px] text-rd-muted">{g.short}</p>
          </div>
        </div>
        <img src={s.image} alt="" loading="lazy" className={`shrink-0 object-contain drop-shadow-[0_14px_18px_rgba(1,32,60,0.18)] ${k === "fine" ? "w-[50%] max-w-[230px] scale-125 lg:w-[52%]" : "h-[120px] w-auto lg:h-[190px]"}`} />
      </div>
      <div className="hidden flex-1 flex-col px-8 pb-8 pt-8 lg:flex">
        <h3 className="text-[22px] font-semibold text-rd-navy">{g.name}</h3>
        <p className="mt-2 text-[14px] text-rd-muted">{g.desc}</p>
        <ul className="mb-8 mt-5 flex flex-col gap-3">
          {g.points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-[14px] text-rd-ink">
              <span className="inline-flex size-[18px] shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: s.accent }}>
                <Ico name="check" size={12} strokeWidth={3} className="text-white" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Link href={href} prefetch={false} className="group mt-auto inline-flex w-fit translate-y-0 items-center gap-2 rounded-full border border-rd-navy px-5 py-3 text-[14px] font-medium text-rd-navy transition-colors hover:bg-rd-navy hover:text-white">
          {g.cta}
          <Ico name="chevron" size={16} className="rd-flip transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export default function FindDrop() {
  const { lang } = useTranslation();
  const c = useRohtoCopy(lang);
  const [testing, setTesting] = useState(false);
  const scrollHow = () => document.getElementById("how-blink")?.scrollIntoView({ behavior: "smooth" });
  const trustIcons = ["lock", "clock", "sparkle"];

  return (
    <div className="pb-6">
      <div className="rd-container pt-6 lg:pt-[30px]">
        <Breadcrumb
          className="hidden lg:block"
          items={[
            { label: c.crumbs.home, href: `/${lang}/` },
            { label: c.crumbs.store, href: `/${lang}/shop/` },
            { label: c.crumbs.rohto, href: `/${lang}/brand/27/` },
            { label: c.crumbs.page },
          ]}
        />

        {/* Hero */}
        <section className="mt-2 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_560px] lg:items-center lg:gap-10 lg:rounded-[32px] lg:bg-[#eff6fd] lg:p-10 lg:ps-16">
          <div className="relative order-2 overflow-hidden rounded-[24px] lg:order-none lg:col-start-2 lg:row-start-1">
            <div className="relative h-[300px] lg:h-auto lg:aspect-[560/520]">
              <picture>
                <source media="(min-width: 1024px)" srcSet={`${R}/visual.webp`} />
                <img src="/redesign/photo-6.webp" alt="Rohto eye drops" className="absolute inset-0 size-full object-cover rd-kenburns" />
              </picture>
              <span className="absolute start-5 top-5 hidden items-center gap-2 rounded-full bg-rd-navy/70 px-4 py-2 text-[14px] text-white backdrop-blur lg:inline-flex">
                <span className="size-2 animate-pulse rounded-full bg-[#ff4b4b]" />
                {c.live}
              </span>
              <div className="absolute bottom-3 start-3 flex items-center gap-3 rounded-[16px] bg-white p-3 shadow-[0_10px_30px_rgba(1,32,60,0.14)] lg:bottom-5 lg:start-5 lg:gap-4 lg:p-4">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#eaf3fc] text-rd-blue lg:size-12">
                  <Ico name="eye" size={20} />
                </span>
                <div>
                  <p className="text-[11px] text-rd-muted lg:text-[13px]">{c.firstBlinkAt}</p>
                  <p className="text-[14px] font-semibold text-rd-navy lg:hidden">7s → {c.heroMatch}</p>
                  <p className="hidden text-[26px] font-medium leading-tight text-rd-navy lg:block">7s</p>
                </div>
                <div className="hidden border-s border-rd-line ps-4 lg:block">
                  <p className="text-[13px] text-rd-muted">{c.yourMatch}</p>
                  <p className="text-[16px] font-semibold text-[#c2185b]">{c.heroMatch}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 lg:mt-0 lg:col-start-1 lg:row-start-1">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-rd-blue"><span className="lg:hidden">{c.kickerShort}</span><span className="hidden lg:inline">{c.kicker}</span></p>
            <h1 className="mt-3 text-[30px] leading-[1.18] text-rd-navy lg:mt-4 lg:text-[52px] lg:leading-[1.15]">{c.title}</h1>
            <p className="mt-4 text-[15px] leading-[1.7] text-rd-muted lg:mt-6 lg:max-w-[500px] lg:text-[17px]"><span className="lg:hidden">{c.leadShort}</span><span className="hidden lg:inline">{c.lead}</span></p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-9">
              <button type="button" onClick={() => setTesting(true)} className="inline-flex h-[56px] items-center justify-center gap-3 rounded-full bg-rd-navy px-7 text-[16px] font-medium text-white transition-colors hover:bg-rd-blue">
                <Ico name="camera" size={20} />
                {c.start}
              </button>
              <button type="button" onClick={scrollHow} className="hidden h-[56px] items-center justify-center rounded-full border border-[#bfd3e6] bg-white px-7 text-[16px] font-medium text-rd-navy transition-colors hover:border-rd-navy sm:inline-flex">
                {c.how}
              </button>
            </div>
            <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-rd-muted sm:justify-start lg:mt-8 lg:text-[14px]">
              {trustIcons.map((ic, i) => (
                <li key={ic} className="flex items-center gap-2">
                  <Ico name={ic} size={16} className="text-rd-blue" />
                  <span className="lg:hidden">{c.trustShort[i]}</span>
                  <span className="hidden lg:inline">{c.trust[i]}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section id="how-blink" className="scroll-mt-28 pt-14 lg:pt-[100px]">
          <h2 className="text-[24px] text-rd-navy lg:text-[40px]"><span className="lg:hidden">{c.how}</span><span className="hidden lg:inline">{c.howTitle}</span></h2>
          <p className="mt-2 hidden text-[16px] text-rd-muted lg:block">{c.howLead}</p>
          <ol className="mt-5 grid gap-4 lg:mt-9 lg:grid-cols-3 lg:gap-6">
            {c.steps.map((s, i) => (
              <Reveal as="li" key={i} delay={0.2 + i * 0.15} className="flex gap-4 rounded-[16px] border border-rd-line bg-white p-4 lg:block lg:rounded-[20px] lg:p-8">
                <div className="flex items-start justify-between lg:mb-10">
                  <span className="hidden rounded-full bg-[#eaf3fc] px-2.5 py-1 text-[12px] font-semibold text-rd-blue lg:inline">{String(i + 1).padStart(2, "0")}</span>
                  <span className="inline-flex size-11 items-center justify-center rounded-[12px] bg-rd-navy text-white lg:size-[54px]">
                    <Ico name={["camera", "eye", "sparkle"][i]} size={22} />
                  </span>
                </div>
                <div>
                  <h3 className="text-[16px] font-medium text-rd-navy lg:text-[22px]"><span className="lg:hidden">{i + 1}. </span>{s.t}</h3>
                  <p className="mt-1 text-[13px] leading-[1.6] text-rd-muted lg:mt-2 lg:text-[15px]"><span className="lg:hidden">{c.stepsShort?.[i] || s.d}</span><span className="hidden lg:inline">{s.d}</span></p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Guide */}
        <section className="pt-14 lg:pt-[100px]">
          <h2 className="text-[24px] text-rd-navy lg:text-[40px]">{c.guideTitle}</h2>
          <p className="mt-2 hidden max-w-[430px] text-[16px] text-rd-muted lg:block">{c.guideLead}</p>
          <div className="mt-5 grid gap-4 lg:mt-9 lg:grid-cols-3 lg:gap-6">
            {["dry", "mild", "fine"].map((k, i) => (
              <Reveal key={k} delay={0.2 + i * 0.15} className="h-full"><GuideCard k={k} g={c.guides[k]} c={c} lang={lang} /></Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* FAQ */}
      <section className="mt-14 bg-[#f9f9f9] py-14 lg:mt-[100px] lg:py-[100px]">
        <div className="rd-container grid items-center gap-10 lg:grid-cols-[1fr_560px] lg:gap-20">
          <div>
            <Eyebrow>{c.faqEyebrow}</Eyebrow>
            <h2 className="mt-1 text-[24px] text-rd-ink lg:whitespace-nowrap lg:text-[48px]">{c.faqTitle}</h2>
            <div className="mt-6 flex flex-col gap-2 lg:mt-10 lg:gap-6">
              {c.faqs.map((f) => <Accordion key={f.q} title={f.q} html={`<p>${f.a}</p>`} size="md" icon="chev" divider />)}
            </div>
          </div>
          <Reveal className="relative hidden aspect-square overflow-hidden rounded-[24px] lg:block">
            <img src={`${R}/faq.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </Reveal>
        </div>
      </section>

      {/* Privacy */}
      <section className="rd-container pt-14 lg:pt-[100px]">
        <div className="mx-auto max-w-[1280px] rounded-[24px] bg-rd-navy p-6 text-white lg:flex lg:items-start lg:justify-between lg:gap-10 lg:p-[50px]">
          <div className="lg:flex lg:max-w-[520px] lg:gap-5">
            <span className="inline-flex size-12 items-center justify-center rounded-[14px] bg-white/10 text-[#9cc6ee] lg:size-16 lg:rounded-[16px]">
              <Ico name="shield" size={26} />
            </span>
            <div className="mt-5 lg:mt-0">
              <h2 className="text-[20px] font-medium lg:text-[30px]">{c.privacyTitle}</h2>
              <p className="mt-3 text-[14px] leading-[1.6] text-white/70 lg:mt-2 lg:text-[15px]">
                <span className="lg:hidden">{c.privacyLeadShort}</span>
                <span className="hidden lg:inline">{c.privacyLead}</span>
              </p>
            </div>
          </div>
          <ul className="hidden gap-10 lg:flex">
            {c.privacy.map((p) => (
              <li key={p.t} className="w-[170px]">
                <p className="text-[15px] font-semibold">{p.t}</p>
                <p className="mt-2 text-[13px] leading-[1.55] text-white/70">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {testing && <BlinkTest onClose={() => setTesting(false)} />}
    </div>
  );
}
