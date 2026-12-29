"use client";
import React, { useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

const CARDS_PER_PAGE = 4;

export default function ShopByNeedSection({ categories: categoriesProp }) {
  const { t, lang } = useTranslation();
  const isRtl = lang === "ar";
  const trackRef = useRef(null);
  const [activePage, setActivePage] = useState(0);
  const categories = categoriesProp || [];
  const totalPages = Math.ceil(categories.length / CARDS_PER_PAGE);

  const scrollToPage = useCallback((page) => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / categories.length;
    const scrollLeft = page * CARDS_PER_PAGE * cardWidth;
    el.scrollTo({ left: isRtl ? -scrollLeft : scrollLeft, behavior: "smooth" });
    setActivePage(page);
  }, [isRtl, categories.length]);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / categories.length;
    const page = Math.round(Math.abs(el.scrollLeft) / (CARDS_PER_PAGE * cardWidth));
    setActivePage(Math.min(page, totalPages - 1));
  }, [totalPages, categories.length]);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  if (!categories.length) return null;

  return (
    <section className="w-full bg-white py-[100px]">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-[60px]">
        {/* Header */}
        <motion.div
          className="flex items-end justify-between"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="block w-8 h-px bg-[#6F6F6F]" />
              <span className="text-xs font-normal text-[#6F6F6F] font-poppins tracking-wide uppercase">
                {t("home.shopByNeed.eyebrow")}
              </span>
            </div>
            <h2 className="text-[40px] md:text-[48px] font-normal text-[#11181F] leading-normal max-w-md">
              {t("home.shopByNeed.headingBefore")}{" "}
              <span className="font-(family-name:--font-fraunces) italic text-[#E4242C]">
                {t("home.shopByNeed.headingRed1")}
              </span>
              <br />
              <span className="font-(family-name:--font-fraunces) italic text-[#E4242C]">
                {t("home.shopByNeed.headingRed2")}
              </span>{" "}
              {t("home.shopByNeed.headingAfter")}
            </h2>
          </div>
          <Link
            href={`/${lang}/categories`}
            className="flex items-center gap-2 text-sm font-normal text-[#11181F] hover:opacity-70 transition-opacity shrink-0 mb-2"
          >
            {t("home.shopByNeed.allCategories")}
            <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </motion.div>

        {/* Cards carousel */}
        <motion.div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          dir={isRtl ? "rtl" : "ltr"}
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {categories.map(({ id, name, image }) => (
            <motion.div key={id} variants={staggerItem}>
              <Link
                href={`/${lang}/categories/${id}`}
                className="relative flex-none w-[calc((100%-72px)/4)] min-w-[200px] h-[300px] rounded-3xl overflow-hidden snap-start group block"
              >
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 80vw, 282px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute bottom-5 left-5 right-5 text-white text-2xl font-medium leading-tight">
                  {name}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Dots */}
        <div className="flex justify-center gap-1">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToPage(i)}
              aria-label={`Page ${i + 1}`}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === activePage ? "bg-[#979797]" : "bg-[#ebebeb]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
