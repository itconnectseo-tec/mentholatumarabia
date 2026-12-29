import React from "react";
import HomeRedesign from "@/components/redesign/home/HomeRedesign";
import { PAGE_META } from "@/config/pageMeta";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const meta = PAGE_META.home[lang] ?? PAGE_META.home.en;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `https://www.mentholatumarabia.com/${lang}/`,
      languages: {
        en: "https://www.mentholatumarabia.com/en/",
        ar: "https://www.mentholatumarabia.com/ar/",
        "x-default": "https://www.mentholatumarabia.com/",
      },
    },
  };
}

// Only the fields the home page renders are passed to the client.
function pick(d) {
  if (!d) return null;
  return {
    categories: (d.categories || []).map(({ id, name, desc, image }) => ({ id, name, desc, image })),
    blogs: (d.blogs || []).map(({ title, slug, thumbnail, image, category, read_time }) => ({ title, slug, thumbnail, image, category, read_time })),
    trusted_products: (d.trusted_products || []).map(({ id, brand_id, name, slug, thumbnail, short }) => ({
      id, brand_id, name, slug, thumbnail, short: short || null,
    })),
    whats_new: d.whats_new || null,
    reviews: (d.reviews || []).map(({ id, rating, comment, user_name, user_job_title, image }) => ({
      id, rating, comment, user_name, user_job_title, image,
    })),
  };
}

async function getHome(lang) {
  try {
    const res = await fetch("https://api.mentholatumarabia.com/api/website/home", {
      headers: { "Accept-Language": lang },
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error(String(res.status));
    return pick(await res.json());
  } catch (e) {
    if (process.env.RD_FIXTURE) {
      const fx = (await import("@/components/redesign/home/fixture.json")).default;
      return pick(fx[lang] || fx.en);
    }
    console.error("Home data fetch failed:", e?.message);
    return null;
  }
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  const data = await getHome(lang);
  return (
    <>
      <link rel="preload" as="image" href="/redesign/hero-photo.webp" fetchPriority="high" />
      <HomeRedesign data={data} />
    </>
  );
}
