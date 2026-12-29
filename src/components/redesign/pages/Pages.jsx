"use client";
/* About, Contact, Blog, legal and Sustainability pages in the redesign's
 * visual language (no Figma frames exist for these; they follow the
 * collection / product page system: rd-container, sky panels, 24px radii). */
import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/context/LanguageContext";
import { Breadcrumb, cleanHtml } from "../shared";
import { Reveal } from "../motion";
import { RdButton } from "../ui";
import { Accordion } from "../product/ProductPage";
import { contact as sendContact } from "@/services/mainService";

const R = "/redesign";

function Kicker({ children, light = false }) {
  return <p className={`text-[13px] font-medium ${light ? "text-white/80" : "text-rd-blue"}`}>{children}</p>;
}

/* Split hero used by every page here: text on a sky panel, photo beside it. */
function PageHero({ crumbs, kicker, title, lead, image, children }) {
  return (
    <>
      <Breadcrumb items={crumbs} />
      <section className="mt-6 grid overflow-hidden rounded-[24px] bg-rd-sky p-4 sm:p-6 lg:mt-[51px] lg:grid-cols-[1fr_560px] lg:items-center lg:gap-6 lg:rounded-[32px] lg:p-6">
        <div className="order-2 px-2 pb-4 pt-6 lg:order-1 lg:px-6 lg:py-10">
          <Reveal as="div"><Kicker>{kicker}</Kicker></Reveal>
          <Reveal as="h1" delay={0.12} className="mt-2 text-[30px] font-medium leading-[1.15] text-rd-navy lg:mt-5 lg:text-[50px]">{title}</Reveal>
          {lead && <Reveal as="p" delay={0.24} className="mt-4 max-w-[560px] text-[16px] leading-[1.65] text-rd-muted lg:mt-6 lg:text-[17px]">{lead}</Reveal>}
          {children}
        </div>
        <div className="relative order-1 aspect-[560/360] overflow-hidden rounded-[18px] lg:order-2 lg:rounded-[24px]">
          <img src={image} alt="" className="rd-kenburns absolute inset-0 size-full object-cover" />
        </div>
      </section>
    </>
  );
}

/* ---------------- About ---------------- */
const VALUE_KEYS = ["supportingSociety", "trustAndRespect", "happyCustomers", "ourPeople", "meaningfulExistence", "continuousImprovement", "relentlessPassion"];

export function AboutPage() {
  const { t, tRaw, lang } = useTranslation();
  const stats = tRaw("rd.pages.stats") || [];
  return (
    <div className="pb-20 pt-5 lg:pb-[120px] lg:pt-6">
      <div className="rd-container">
        <PageHero
          crumbs={[{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t("rd.nav.about") }]}
          kicker={t("rd.pages.aboutKicker")}
          title={t("about.heroTitle")}
          lead={t("about.whoWeAre.paragraph3")}
          image={`${R}/photo-8.webp`}
        >
          <Reveal delay={0.36} className="mt-7"><RdButton href={`/${lang}/shop/`}>{t("rd.pages.aboutCta")}</RdButton></Reveal>
        </PageHero>

        <ul className="mt-10 grid grid-cols-3 gap-3 lg:mt-14 lg:gap-6">
          {stats.map(([n, l], i) => (
            <Reveal as="li" key={l} delay={0.2 + i * 0.15} className="rounded-[20px] border border-rd-line bg-white px-3 py-5 text-center lg:py-8">
              <p dir="ltr" className="text-[28px] font-medium text-rd-blue lg:text-[48px]">{n}</p>
              <p className="mt-1 text-[12px] leading-[1.4] text-rd-muted lg:text-[15px]">{l}</p>
            </Reveal>
          ))}
        </ul>

        <section className="mt-16 grid items-center gap-8 lg:mt-[100px] lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
            <img src={`${R}/film-image.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </Reveal>
          <div>
            <Kicker>{t("about.whoWeAre.sectionTitle")}</Kicker>
            <h2 className="mt-2 text-[26px] leading-[1.25] text-rd-navy lg:text-[40px]">{t("about.whoWeAre.mainHeading")}</h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-rd-muted lg:text-[16px]">{t("about.whoWeAre.paragraph1")}</p>
          </div>
        </section>

        <section className="mt-16 lg:mt-[100px]">
          <Kicker>{t("rd.pages.historyKicker")}</Kicker>
          <h2 className="mt-2 text-[26px] text-rd-navy lg:text-[40px]">{t("rd.pages.since")}</h2>
          <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-6">
            {[
              ["1889", "Mentholatum", t("about.ourHistory.mentholatumHistory"), `${R}/photo-3.webp`],
              ["1899", "Rohto", t("about.ourHistory.rohtoHistory"), `${R}/photo-6.webp`],
            ].map(([year, name, text, img], i) => (
              <Reveal as="article" key={year} delay={0.2 + i * 0.15} className="overflow-hidden rounded-[24px] bg-rd-soft">
                <div className="relative aspect-[16/8] overflow-hidden">
                  <img src={img} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
                  <span className="absolute start-5 top-5 rounded-full bg-white px-4 py-1.5 text-[14px] font-semibold text-rd-navy">{year}</span>
                </div>
                <div className="p-6 lg:p-8">
                  <h3 className="text-[22px] font-medium text-rd-navy">{name}</h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-rd-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="science" className="mt-16 scroll-mt-24 overflow-hidden rounded-[24px] bg-rd-navy text-white lg:mt-[100px] lg:grid lg:grid-cols-2">
          <div className="p-7 lg:p-14">
            <Kicker light>{t("rd.pages.scienceKicker")}</Kicker>
            <h2 className="mt-2 text-[26px] leading-[1.25] lg:text-[38px]">{t("rd.pages.scienceTitle")}</h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-white/80 lg:text-[16px]">{t("about.whoWeAre.paragraph2")}</p>
          </div>
          <div className="relative min-h-[240px]">
            <img src={`${R}/photo-4.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
        </section>

        <section className="mt-16 lg:mt-[100px]">
          <Kicker>{t("rd.pages.valuesKicker")}</Kicker>
          <h2 className="mt-2 text-[26px] text-rd-navy lg:text-[40px]">{t("about.ourPhilosophy.sectionTitle")}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            {VALUE_KEYS.map((k, i) => (
              <Reveal as="li" key={k} delay={0.2 + (i % 4) * 0.15} className="rounded-[20px] border border-rd-line bg-white p-6">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-rd-sky text-[14px] font-semibold text-rd-blue">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-[17px] font-medium text-rd-navy">{t(`about.ourPhilosophy.events.${k}.title`)}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-rd-muted">{t(`about.ourPhilosophy.events.${k}.description`)}</p>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

/* ---------------- Contact ---------------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-[14px] font-medium text-rd-navy">{label}</span>
      <span className="mt-2 block">{children}</span>
      {error && <span className="mt-1.5 block text-[13px] text-rd-red">{error}</span>}
    </label>
  );
}

function ContactForm() {
  const { t, tRaw } = useTranslation();
  const types = tRaw("rd.pages.types") || [];
  const [v, setV] = useState({ name: "", email: "", type: "", reason: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const input = "h-12 w-full rounded-[12px] border border-[#d3dae1] bg-white px-4 text-[15px] text-rd-ink outline-none focus:border-rd-blue";
  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    ["name", "email", "type", "reason"].forEach((k) => !v[k].trim() && (err[k] = t("rd.pages.required")));
    if (v.email && !EMAIL_RE.test(v.email)) err.email = t("rd.pages.badEmail");
    setErrors(err);
    if (Object.keys(err).length) return;
    setState("sending");
    try {
      await sendContact({ name: v.name, email: v.email, type: v.type, reason: v.reason });
      setState("sent");
      setV({ name: "", email: "", type: "", reason: "" });
    } catch {
      setState("error");
    }
  };
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  return (
    <form onSubmit={submit} noValidate className="rounded-[24px] border border-rd-line bg-white p-6 lg:p-10">
      <h2 className="text-[24px] font-medium text-rd-navy lg:text-[30px]">{t("rd.pages.formTitle")}</h2>
      <p className="mt-2 text-[15px] text-rd-muted">{t("rd.pages.formLead")}</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field label={t("contact.contactForm.name")} error={errors.name}><input className={input} value={v.name} onChange={set("name")} autoComplete="name" /></Field>
        <Field label={t("contact.contactForm.email")} error={errors.email}><input className={input} type="email" value={v.email} onChange={set("email")} autoComplete="email" /></Field>
      </div>
      <div className="mt-5">
        <Field label={t("contact.contactForm.type")} error={errors.type}>
          <select className={`${input} appearance-none`} value={v.type} onChange={set("type")}>
            <option value="">{t("rd.pages.typePh")}</option>
            {types.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
      </div>
      <div className="mt-5">
        <Field label={t("contact.contactForm.reason")} error={errors.reason}>
          <textarea rows={5} className={`${input} h-auto resize-y py-3`} value={v.reason} onChange={set("reason")} />
        </Field>
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="h-12 rounded-full bg-rd-blue px-8 text-[16px] font-medium text-white transition-colors hover:bg-rd-navy disabled:opacity-60">
          {state === "sending" ? t("rd.pages.sending") : t("contact.contactForm.submit")}
        </button>
        <p role="status" className={`text-[14px] ${state === "error" ? "text-rd-red" : "text-[#1a8a4a]"}`}>
          {state === "sent" ? t("contact.contactForm.successMessage") : state === "error" ? t("rd.pages.sendError") : ""}
        </p>
      </div>
    </form>
  );
}

export function ContactPage() {
  const { t, tRaw, lang } = useTranslation();
  const countries = tRaw("contact.countries") || {};
  const faqs = tRaw("rd.pages.faqs") || [];
  return (
    <div className="pb-20 pt-5 lg:pb-[120px] lg:pt-6">
      <div className="rd-container">
        <PageHero
          crumbs={[{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t("rd.nav.contact") }]}
          kicker={t("rd.pages.contactKicker")}
          title={t("contact.hero.title")}
          lead={t("contact.hero.intro")}
          image={`${R}/hero-photo.webp`}
        />

        <section className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
          <ContactForm />
          <aside className="rounded-[24px] bg-rd-soft p-6 lg:p-8">
            <p className="text-[15px] leading-[1.7] text-rd-muted">{t("contact.hero.description")}</p>
          </aside>
        </section>

        <section className="mt-16 lg:mt-[100px]">
          <Kicker>{t("contact.regions.middleEast")}</Kicker>
          <h2 className="mt-2 text-[26px] text-rd-navy lg:text-[40px]">{t("rd.pages.distributorsTitle")}</h2>
          <p className="mt-2 text-[15px] text-rd-muted">{t("rd.pages.distributorsLead")}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {Object.entries(countries).map(([k, c], i) =>
              (c.distributors || []).map((d, j) => (
                <Reveal as="li" key={`${k}-${j}`} delay={0.2 + (i % 3) * 0.15} className="flex flex-col rounded-[20px] border border-rd-line bg-white p-6">
                  <p className="text-[13px] font-medium text-rd-blue">{c.name}</p>
                  <h3 className="mt-1 text-[17px] font-medium text-rd-navy">{d.company}</h3>
                  {d.address && <p className="mt-2 text-[14px] leading-[1.6] text-rd-muted">{d.address}</p>}
                  <div className="mt-4 flex flex-col gap-1.5 text-[14px]">
                    {d.phone && <a href={`tel:${d.phone}`} dir="ltr" className="w-fit text-rd-ink hover:text-rd-blue"><span className="text-rd-muted">{t("rd.pages.phone")}: </span>{d.phone}</a>}
                    {d.email && <a href={`mailto:${d.email}`} className="w-fit break-all text-rd-ink hover:text-rd-blue"><span className="text-rd-muted">{t("rd.pages.email")}: </span>{d.email}</a>}
                  </div>
                </Reveal>
              )),
            )}
          </ul>
        </section>
      </div>

      <section id="faq" className="mt-16 scroll-mt-24 bg-[#f9f9f9] py-14 lg:mt-[100px] lg:py-[100px]">
        <div className="rd-container grid items-center gap-10 lg:grid-cols-[1fr_560px] lg:gap-20">
          <div>
            <Kicker>{t("rd.pages.faqKicker")}</Kicker>
            <h2 className="mt-1 text-[24px] text-rd-ink lg:text-[44px]">{t("rd.pages.faqTitle")}</h2>
            <div className="mt-6 flex flex-col gap-2 lg:mt-10 lg:gap-6">
              {faqs.map(([q, a]) => <Accordion key={q} title={q} html={`<p>${a}</p>`} size="md" icon="chev" divider />)}
            </div>
          </div>
          <div className="relative hidden aspect-square overflow-hidden rounded-[24px] lg:block">
            <img src={`${R}/product/faq-img.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------------- Blog ---------------- */
const fmtDate = (d, lang) => {
  if (!d) return "";
  const x = new Date(d);
  return Number.isNaN(x.getTime()) ? "" : x.toLocaleDateString(lang === "ar" ? "ar" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
};

function BlogCard({ b, lang, t, big = false }) {
  return (
    <article className={`group/card flex h-full flex-col overflow-hidden rounded-[20px] bg-rd-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(1,32,60,0.10)] ${big ? "lg:grid lg:grid-cols-2" : ""}`}>
      <Link href={`/${lang}/blogs/${b.slug}/`} prefetch={false} className={`relative block overflow-hidden ${big ? "aspect-[16/10] lg:aspect-auto lg:min-h-[380px]" : "aspect-[16/10]"}`}>
        <img src={b.thumbnail || b.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover/card:scale-[1.05]" />
      </Link>
      <div className={`flex flex-1 flex-col p-6 ${big ? "lg:justify-center lg:p-10" : ""}`}>
        {b.created_at && <p className="text-[12px] uppercase tracking-[0.08em] text-rd-muted">{fmtDate(b.created_at, lang)}</p>}
        <h3 className={`mt-2 font-medium leading-[1.4] text-rd-navy ${big ? "text-[22px] lg:text-[30px]" : "text-[18px]"}`}>
          <Link href={`/${lang}/blogs/${b.slug}/`} prefetch={false} className="hover:text-rd-blue">{b.title}</Link>
        </h3>
        {b.excerpt && <p className="mt-3 line-clamp-3 text-[14px] leading-[1.65] text-rd-muted">{b.excerpt}</p>}
        <Link href={`/${lang}/blogs/${b.slug}/`} prefetch={false} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] text-rd-red transition-all hover:gap-2.5">
          {t("rd.pages.readMore")}
          <img src={`${R}/arrow-red.svg`} alt="" className="rd-flip size-4" />
        </Link>
      </div>
    </article>
  );
}

export function BlogList({ blogs = [] }) {
  const { t, lang } = useTranslation();
  const [first, ...rest] = blogs;
  return (
    <div className="pb-20 pt-5 lg:pb-[120px] lg:pt-6">
      <div className="rd-container">
        <Breadcrumb items={[{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t("rd.nav.blog") }]} />
        <header className="mt-8 max-w-[760px] lg:mt-12">
          <Kicker>{t("rd.pages.blogKicker")}</Kicker>
          <h1 className="mt-2 text-[32px] font-medium leading-[1.15] text-rd-navy lg:text-[52px]">{t("rd.pages.blogTitle")}</h1>
          <p className="mt-4 text-[16px] leading-[1.65] text-rd-muted lg:text-[17px]">{t("rd.pages.blogLead")}</p>
        </header>
        {first && <Reveal className="mt-10 lg:mt-14"><BlogCard b={first} lang={lang} t={t} big /></Reveal>}
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
          {rest.map((b, i) => (
            <Reveal as="li" key={b.slug} delay={0.2 + (i % 3) * 0.15}><BlogCard b={b} lang={lang} t={t} /></Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function BlogPost({ blog, more = [] }) {
  const { t, lang } = useTranslation();
  const others = more.filter((b) => b.slug !== blog.slug).slice(0, 3);
  return (
    <div className="pb-20 pt-5 lg:pb-[120px] lg:pt-6">
      <div className="rd-container">
        <Breadcrumb items={[{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t("rd.nav.blog"), href: `/${lang}/blogs/` }, { label: blog.title }]} />
        <article className="mx-auto mt-8 max-w-[860px] lg:mt-12">
          <Kicker>{t("rd.pages.blogKicker")}{blog.created_at ? ` · ${fmtDate(blog.created_at, lang)}` : ""}</Kicker>
          <h1 className="mt-3 text-[28px] font-medium leading-[1.25] text-rd-navy lg:text-[44px]">{blog.title}</h1>
          {blog.excerpt && <p className="mt-4 text-[17px] leading-[1.65] text-rd-muted">{blog.excerpt}</p>}
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[24px]">
            <img src={blog.image || blog.thumbnail} alt="" className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="rd-prose mt-10 text-[16px] leading-[1.8] text-rd-ink" dangerouslySetInnerHTML={{ __html: cleanHtml(blog.content) }} />
          <Link href={`/${lang}/blogs/`} prefetch={false} className="mt-10 inline-flex items-center gap-2 text-[15px] font-medium text-rd-blue hover:underline">
            <img src={`${R}/chev-l.svg`} alt="" className="rd-flip size-4" />
            {t("rd.pages.back")}
          </Link>
        </article>
        {others.length > 0 && (
          <section className="mt-16 lg:mt-[100px]">
            <h2 className="text-[24px] text-rd-navy lg:text-[36px]">{t("rd.pages.related")}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((b) => <li key={b.slug}><BlogCard b={b} lang={lang} t={t} /></li>)}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

/* ---------------- Privacy / Terms ---------------- */
const PRIVACY_KEYS = ["introduction", "data_privacy", "data_collection", "usage", "data_retention", "data_sharing", "cookies", "your_rights", "limited_license", "policy_updates", "enforceability"];

export function LegalPage({ kind }) {
  const { t, tRaw, lang } = useTranslation();
  const privacy = kind === "privacy";
  const root = privacy ? "privacy_policy" : "terms_conditions";
  const sections = privacy
    ? PRIVACY_KEYS.map((k) => ({ id: k, title: t(`${root}.${k}.title`), body: tRaw(`${root}.${k}.description`) }))
    : [{ id: "terms", title: t(`${root}.title`), body: t(`${root}.description`) }];
  const paras = (body) => (Array.isArray(body) ? body.map(String) : String(body || "").split(/\n+/)).map((x) => x.trim()).filter(Boolean);
  // "- item" lines become a list
  const blocks = (lines) =>
    lines.reduce((out, l) => {
      if (/^[-•]\s+/.test(l)) {
        const item = l.replace(/^[-•]\s+/, "");
        if (Array.isArray(out[out.length - 1])) out[out.length - 1].push(item);
        else out.push([item]);
      } else out.push(l);
      return out;
    }, []);
  return (
    <div className="pb-20 pt-5 lg:pb-[120px] lg:pt-6">
      <div className="rd-container">
        <Breadcrumb items={[{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t(`${root}.title`) }]} />
        <header className="mt-6 rounded-[24px] bg-rd-sky px-6 py-10 lg:mt-[51px] lg:rounded-[32px] lg:px-14 lg:py-16">
          <Kicker>{privacy ? t("rd.pages.privacyKicker") : t("rd.pages.termsKicker")}</Kicker>
          <h1 className="mt-2 text-[32px] font-medium text-rd-navy lg:text-[52px]">{t(`${root}.title`)}</h1>
          <p className="mt-4 max-w-[760px] text-[16px] leading-[1.65] text-rd-muted lg:text-[17px]">{t(`${root}.subtitle`)}</p>
        </header>
        <div className={`mt-10 grid gap-10 lg:mt-14 ${privacy ? "lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16" : ""}`}>
          {privacy && (
            <nav aria-label={t("rd.pages.contents")} className="hidden lg:block">
              <div className="sticky top-28">
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-rd-blue">{t("rd.pages.contents")}</p>
                <ul className="mt-4 flex flex-col gap-2.5 border-s border-rd-line ps-4">
                  {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-[14px] text-rd-muted hover:text-rd-blue">{s.title}</a></li>)}
                </ul>
              </div>
            </nav>
          )}
          <div className="max-w-[820px]">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-rd-line py-8 first:pt-0 last:border-0">
                {privacy && <h2 className="text-[20px] font-medium text-rd-navy lg:text-[24px]">{s.title}</h2>}
                <div className="mt-4 flex flex-col gap-4 text-[15px] leading-[1.8] text-rd-muted lg:text-[16px]">
                  {blocks(paras(s.body)).map((b, i) =>
                    Array.isArray(b) ? (
                      <ul key={i} className="flex list-disc flex-col gap-2 ps-5 marker:text-rd-blue">{b.map((li, j) => <li key={j}>{li}</li>)}</ul>
                    ) : (
                      <p key={i}>{b}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
            <p className="mt-6 text-[14px] text-rd-muted">
              <Link href={`/${lang}/${privacy ? "terms" : "Privacy"}/`} prefetch={false} className="text-rd-blue underline underline-offset-2">
                {privacy ? t("terms_conditions.title") : t("privacy_policy.title")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Sustainability ---------------- */
export function SustainPage() {
  const { t, tRaw, lang } = useTranslation();
  const social = tRaw("rd.pages.envSocial") || [];
  return (
    <div className="pb-20 pt-5 lg:pb-[120px] lg:pt-6">
      <div className="rd-container">
        <PageHero
          crumbs={[{ label: t("rd.crumbs.home"), href: `/${lang}/` }, { label: t("rd.footer.sustain") }]}
          kicker={t("rd.pages.envKicker")}
          title={t("rd.pages.envTitle")}
          lead={t("rd.pages.envIntro")}
          image={`${R}/photo-8.webp`}
        />
        <section className="mt-16 grid gap-8 lg:mt-[100px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Kicker>01</Kicker>
            <h2 className="mt-2 text-[26px] text-rd-navy lg:text-[40px]">{t("rd.pages.envSocialTitle")}</h2>
            <ul className="mt-6 flex flex-col gap-4">
              {social.map((p, i) => (
                <Reveal as="li" key={i} delay={0.2 + i * 0.15} className="flex gap-4 rounded-[20px] border border-rd-line bg-white p-5 lg:p-6">
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-rd-sky text-[13px] font-semibold text-rd-blue">{i + 1}</span>
                  <p className="text-[15px] leading-[1.7] text-rd-muted">{p}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="relative min-h-[320px] overflow-hidden rounded-[24px]">
            <img src={`${R}/film-image.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </Reveal>
        </section>
        <section className="mt-16 overflow-hidden rounded-[24px] bg-rd-navy text-white lg:mt-[100px] lg:grid lg:grid-cols-2">
          <div className="relative min-h-[260px]">
            <img src={`${R}/product/love-bg.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="p-7 lg:p-14">
            <Kicker light>02</Kicker>
            <h2 className="mt-2 text-[26px] lg:text-[38px]">{t("rd.pages.envHealthTitle")}</h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-white/80 lg:text-[16px]">{t("rd.pages.envHealth")}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
