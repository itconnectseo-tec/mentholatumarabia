"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "../context/LanguageContext";
import { getBlogs } from "../services/mainService";

function BlogCardSkeleton() {
  return (
    <div className="flex flex-col animate-pulse">
      <div className="rounded-[24px] bg-gray-200 w-full aspect-[384/380]" />
      <div className="px-3 pt-6 pb-6 flex flex-col gap-[18px]">
        <div className="flex justify-between">
          <div className="h-3 w-20 bg-gray-200 rounded" />
          <div className="h-3 w-16 bg-gray-200 rounded" />
        </div>
        <div className="h-5 w-4/5 bg-gray-200 rounded" />
        <div className="h-4 w-24 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

function BlogCard({ blog, lang, t }) {
  const estimatedMinutes = blog.excerpt
    ? Math.max(1, Math.round(blog.excerpt.split(" ").length / 200))
    : 5;
  const arrowIcon = lang === "ar" ? "bi:arrow-left" : "bi:arrow-right";

  return (
    <Link href={`/${lang}/blogs/${blog.slug}`} className="group block">
      <div className="flex flex-col">
        {/* Image */}
        <div className="rounded-[24px] overflow-hidden w-full aspect-[384/380]">
          <img
            loading="lazy"
            src={blog.thumbnail}
            alt={blog.title || "Blog"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="px-3 pt-6 pb-6 flex flex-col gap-[18px]">
          {/* Meta row: category + read time */}
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-poppins font-normal text-[#11181F]">
              {blog.category_name || blog.category || t("home.blogsV2.defaultCategory")}
            </span>
            <span className="text-[12px] font-poppins font-normal text-[#11181F]">
              {estimatedMinutes} {t("home.blogsV2.minRead")}
            </span>
          </div>

          {/* Title — Poppins Medium, muted */}
          <h3 className="text-[20px] font-medium font-poppins text-[#6F6F6F] leading-snug line-clamp-2">
            {blog.title}
          </h3>

          {/* Read More + Bootstrap icon bi:arrow-up-right */}
          <div className="inline-flex items-center gap-1">
            <span className="text-[16px] font-poppins font-normal text-[#E4242C] group-hover:underline">
              {t("home.blogsV2.readMore")}
            </span>
            <Icon icon={arrowIcon} className="w-4 h-4 text-[#E4242C]" />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function BlogsSectionNew({ blogsData, skipOwnFetch, onLoaded }) {
  const { t, lang } = useTranslation();
  const arrowIcon = lang === "ar" ? "bi:arrow-left" : "bi:arrow-right";
  const BLOGS_PER_PAGE = 3;
  const [fetchedBlogs, setFetchedBlogs] = useState([]);
  const [loading, setLoading] = useState(!blogsData && !skipOwnFetch);
  const [activePage, setActivePage] = useState(0);

  useEffect(() => {
    if (blogsData || skipOwnFetch) return;
    getBlogs()
      .then((res) => {
        if (res?.blogs?.data) {
          setFetchedBlogs(res.blogs.data);
        }
      })
      .catch((err) => console.error("Error fetching blogs:", err))
      .finally(() => {
        setLoading(false);
        onLoaded?.();
      });
  }, [blogsData, skipOwnFetch]);

  const blogs = blogsData || fetchedBlogs;
  const totalPages = Math.ceil(blogs.length / BLOGS_PER_PAGE);
  const visibleBlogs = blogs.slice(activePage * BLOGS_PER_PAGE, (activePage + 1) * BLOGS_PER_PAGE);

  useEffect(() => {
    if (totalPages <= 1) return;
    const timer = setInterval(() => {
      setActivePage((prev) => (prev + 1) % totalPages);
    }, 4000);
    return () => clearInterval(timer);
  }, [totalPages]);

  return (
    <section className="w-full bg-white py-25">
      <div className="max-w-300 mx-auto px-4">
        {/* Header row */}
        <div className="flex items-end justify-between mb-15">
          <div className="flex flex-col gap-1">
            {/* Eyebrow with decorative line */}
            <div className="flex items-center gap-2">
              <span className="h-px w-8 bg-[#6F6F6F]" />
              <span className="text-[12px] font-poppins font-normal text-[#6F6F6F]">
                {t("home.blogsV2.eyebrow")}
              </span>
            </div>

            {/* Mixed-style heading: "Read, " + learn (Fraunces italic red) + ", feel better." */}
            <h2 className="text-[48px] font-normal font-poppins text-[#11181F] leading-tight">
              {t("home.blogsV2.headingBefore")}
              <span className="font-(family-name:--font-fraunces) italic text-[#E4242C]">
                {t("home.blogsV2.headingRed")}
              </span>
              {t("home.blogsV2.headingAfter")}
            </h2>
          </div>

          {/* "All articles" link with right-arrow (Bootstrap Icons bi:arrow-right) */}
          <Link
            href={`/${lang}/blogs`}
            className="inline-flex items-center gap-2 text-[14px] font-poppins font-normal text-[#11181F] hover:text-[#E4242C] transition-colors"
          >
            <span>{t("home.blogsV2.viewAll")}</span>
            <Icon icon={arrowIcon} className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <BlogCardSkeleton key={i} />)}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              {visibleBlogs.map((blog, idx) => (
                <BlogCard key={blog.id || idx} blog={blog} lang={lang} t={t} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Pagination dots */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-1 mt-8">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setActivePage(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  activePage === i ? "bg-[#979797]" : "bg-[#EBEBEB]"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
