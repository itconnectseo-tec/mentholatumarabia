import { PAGE_META } from "@/config/pageMeta";
import { BlogList } from "@/components/redesign/pages/Pages";
import { getBlogs } from "@/components/redesign/data";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const meta = PAGE_META.blogs[lang] ?? PAGE_META.blogs.en;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `https://www.mentholatumarabia.com/${lang}/blogs/`,
      languages: { en: "https://www.mentholatumarabia.com/en/blogs/", ar: "https://www.mentholatumarabia.com/ar/blogs/" },
    },
  };
}

export default async function Page({ params }) {
  const { lang } = await params;
  return <BlogList blogs={await getBlogs(lang)} />;
}
