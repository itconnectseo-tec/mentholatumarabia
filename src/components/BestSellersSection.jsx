"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

export default function BestSellersSection({ products: productsProp, brands: brandsProp }) {
  const { t, lang } = useTranslation();
  const isRtl = lang === "ar";
  const [activeDot, setActiveDot] = useState(0);
  const products = productsProp || [];
  const brands = brandsProp || [];

  return (
    <section className="w-full py-[100px] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-[60px]">
        {/* Header row */}
        <motion.div
          className="flex items-end justify-between"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {/* Left: eyebrow + heading */}
          <div className="flex flex-col gap-[4px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-[8px]">
              <span className="w-[32px] h-[1px] bg-[#6F6F6F] shrink-0" />
              <span className="text-[12px] font-normal text-[#6F6F6F] font-poppins">
                {t("home.bestSellers.eyebrow")}
              </span>
            </div>
            {/* Heading: "Most Trusted" + red italic "Products" */}
            <h2 className="text-[48px] font-normal text-[#11181F] leading-normal font-poppins">
              {t("home.bestSellers.headingBefore")}{" "}
              <span className="font-(family-name:--font-fraunces) italic text-[#E4242C]">
                {t("home.bestSellers.headingRed")}
              </span>
            </h2>
          </div>

          {/* Right: Shop all link */}
          <Link
            href={`/${lang}/shop`}
            className="flex items-center gap-[8px] text-[14px] font-normal text-[#11181F] font-poppins shrink-0 mb-[6px] hover:opacity-70 transition-opacity"
          >
            {t("home.bestSellers.shopAll")}
            {isRtl ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 8H2" stroke="#11181F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M6 4L2 8L6 12" stroke="#11181F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 8H14" stroke="#11181F" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M10 4L14 8L10 12" stroke="#11181F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </Link>
        </motion.div>

        {/* Product cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDot}
            className="grid grid-cols-4 gap-[24px]"
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="visible"
            exit={{ opacity: 0, y: -12, transition: { duration: 0.18, ease: "easeIn" } }}
            viewport={viewportOnce}
          >
            {products.slice(activeDot * 4, activeDot * 4 + 4).map((product) => {
              const name = product.name;
              const brandName = brands.find((b) => b.id === product.brand_id)?.name;
              const slug = product.slug;
              return (
                <motion.div key={product.id} variants={staggerItem}>
                  <Link
                    href={`/${lang}/product/${slug}`}
                    className="flex flex-col rounded-[28px] border border-[#E0E0E0] bg-white overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
                  >
                    {/* Image */}
                    <div className="w-full aspect-[280/283] overflow-hidden">
                      <img
                        src={product.thumbnail}
                        alt={name || ""}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                      />
                    </div>

                    {/* Content */}
                    <div className="px-[24px] py-[24px] flex flex-col gap-[4px]">
                      <span className="text-[12px] font-normal text-[#6F6F6F] font-poppins">
                        {brandName || ""}
                      </span>
                      <span className="text-[20px] font-normal text-[#11181F] font-(family-name:--font-fraunces) leading-[1.4]">
                        {name || ""}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-[4px]">
          {Array.from({ length: Math.ceil(products.length / 4) }).map((_, dot) => (
            <button
              key={dot}
              onClick={() => setActiveDot(dot)}
              className={`w-[8px] h-[8px] rounded-full transition-colors ${
                activeDot === dot ? "bg-[#979797]" : "bg-[#EBEBEB]"
              }`}
              aria-label={`Page ${dot + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
