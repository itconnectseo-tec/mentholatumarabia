import { notFound } from "next/navigation";
import { BlogPost } from "@/components/redesign/pages/Pages";
import { getBlog, getBlogs, fixtureBlogSlugs } from "@/components/redesign/data";

const BASE_URL = "https://www.mentholatumarabia.com";

export const dynamicParams = true;
export const revalidate = 120;

export async function generateStaticParams() {
  const [en, ar] = await Promise.all([getBlogs("en"), getBlogs("ar")]);
  let slugs = [...new Set([...en, ...ar].map((b) => b.slug))];
  if (!slugs.length && process.env.RD_FIXTURE) slugs = fixtureBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug, lang } = await params;
  const blog = await getBlog(slug, lang);
  if (!blog) return {};
  const title = blog.meta_title || blog.title;
  const description = blog.meta_description || blog.excerpt || "";
  const url = `${BASE_URL}/${lang}/blogs/${slug}/`;
  const image = blog.image || blog.thumbnail;
  return {
    title,
    description,
    ...(blog.meta_keywords && { keywords: blog.meta_keywords }),
    alternates: { canonical: url },
    openGraph: { title, description, type: "article", url, ...(image && { images: [{ url: image }] }) },
  };
}

export default async function Page({ params }) {
  const { slug, lang } = await params;
  const blog = await getBlog(slug, lang);
  if (!blog) notFound();
  const more = await getBlogs(lang);
  return <BlogPost blog={blog} more={more} />;
}
