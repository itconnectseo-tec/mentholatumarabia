"use client";
import 'primereact/resources/themes/lara-light-blue/theme.css';
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Skeleton } from "primereact/skeleton";
import { Paginator } from "primereact/paginator";
import HeroBackground from "@/components/HeroBackground";
import { useTranslation } from "@/context/LanguageContext";
import { getBlogs } from "@/services/mainService";

const LIMIT = 9;

export default function BlogsClient() {
  const { t, lang } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentPage = Math.max(1, parseInt(searchParams.get("page"), 10) || 1);

  const [blogs, setBlogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch blogs for the current page
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getBlogs(currentPage, LIMIT);

        if (!res?.blogs?.data) {
          throw new Error("Invalid response structure");
        }

        setBlogs(res.blogs.data);
        setTotal(res.blogs.total ?? res.blogs.data.length);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to fetch blogs";
        console.error("Error fetching blogs:", err);
        setError(message);
        setBlogs([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage]);

  // Handle pagination by pushing ?page= to the URL
  const onPageChange = useCallback(
    (event) => {
      const nextPage = event.page + 1;
      const params = new URLSearchParams(searchParams.toString());
      if (nextPage <= 1) {
        params.delete("page");
      } else {
        params.set("page", String(nextPage));
      }
      const query = params.toString();
      router.push(`${pathname}${query ? `?${query}` : ""}`, { scroll: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [router, pathname, searchParams]
  );

  return (
  <main className="w-full  mx-auto">
      <HeroBackground bgImage="https://cdn.mentholatumarabia.com/web/blogs-hero.webp" isHome={false}>
        <h1 className="text-3xl text-center my-10 font-bold text-white">
          {t("blogs.pageTitle")}
        </h1>
      </HeroBackground>

      <div className="mx-auto mb-8 py-10">
        <div className="w-[90%] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Skeleton Placeholders */}
          {loading ? (
            [1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full p-4">
                <Skeleton height="250px" className="mb-4" />
                <Skeleton width="70%" height="20px" className="mb-2" />
                <Skeleton width="90%" height="16px" className="mb-2" />
                <Skeleton width="60%" height="16px" />
              </div>
            ))
          ) : blogs.length > 0 ? (
            blogs.map((blog, idx) => (
                <Link key={blog.id || idx} href={`/${lang}/blogs/${blog.slug}`} className="block">
              <div className="group bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <img
                    loading="lazy"
                    src={blog.thumbnail}
                    alt="Blog Image"
                    className="w-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
                  />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mt-4 text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{blog.title}</h3>
                    <p className="text-gray-600 text-sm mt-2 line-clamp-3">{blog.excerpt}</p>
                  </div>
                  <Link href={`/${lang}/blogs/${blog.slug}`} className="text-blue-500 font-medium mt-4 inline-flex items-center group/link">
                    {t("blogs.readMore")}
                    <i className={`pi ${lang === "en" ? "pi-arrow-right" : "pi-arrow-left"} mx-2 transition-transform duration-300 group-hover/link:translate-x-1`}></i>
                  </Link>
                </div>
              </div>
                </Link>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500 py-12">
              No blogs found.
            </div>
          )}
        </div>

        {/* Paginator */}
        {!loading && total > LIMIT && (
          <div className="mt-8 flex justify-center">
            <Paginator
              first={(currentPage - 1) * LIMIT}
              rows={LIMIT}
              totalRecords={total}
              onPageChange={onPageChange}
            />
          </div>
        )}
      </div>
    </main>
  );
}