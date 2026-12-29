import { PAGE_META } from "@/config/pageMeta";
import CategoriesClient from "./client";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const meta = PAGE_META.categories[lang] ?? PAGE_META.categories.en;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `https://www.mentholatumarabia.com/${lang}/categories`,
      languages: {
        en: "https://www.mentholatumarabia.com/en/categories",
        ar: "https://www.mentholatumarabia.com/ar/categories",
      },
    },
  };
}

export default function CategoriesPage() {
  return <CategoriesClient />;
}
