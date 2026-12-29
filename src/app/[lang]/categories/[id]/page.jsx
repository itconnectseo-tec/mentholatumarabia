import { notFound } from "next/navigation";
import Collection from "@/components/redesign/collection/Collection";
import { getCategoryData, fixtureCategoryIds } from "@/components/redesign/data";

const API = "https://api.mentholatumarabia.com/api/website";

export const dynamicParams = true;
export const revalidate = 120;

export async function generateStaticParams() {
  let ids = [];
  try {
    if (process.env.RD_FIXTURE !== "only") {
      const res = await fetch(`${API}/categories`, { headers: { Accept: "application/json" } });
      const d = res.ok ? await res.json() : null;
      ids = (d?.categories || []).map((c) => String(c.id));
    }
  } catch {
    ids = [];
  }
  if (!ids.length) ids = process.env.RD_FIXTURE ? fixtureCategoryIds() : ["1", "2", "3", "4"];
  return ["en", "ar"].flatMap((lang) => ids.map((id) => ({ lang, id })));
}

export async function generateMetadata({ params }) {
  const { lang, id } = await params;
  const c = await getCategoryData(id, lang);
  if (!c) return {};
  return {
    title: `${c.name} | Mentholatum Arabia`,
    description: c.desc,
    alternates: {
      canonical: `https://www.mentholatumarabia.com/${lang}/categories/${id}/`,
      languages: {
        en: `https://www.mentholatumarabia.com/en/categories/${id}/`,
        ar: `https://www.mentholatumarabia.com/ar/categories/${id}/`,
      },
    },
  };
}

export default async function CategoryPage({ params }) {
  const { lang, id } = await params;
  const category = await getCategoryData(id, lang);
  if (!category) notFound();
  return <Collection category={category} />;
}
