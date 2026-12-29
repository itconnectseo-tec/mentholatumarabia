"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

export default function OurHousesSection({ brands: brandsProp }) {
  const { t, lang } = useTranslation();
  const isRtl = lang === "ar";
  const oh = (key) => t(`home.ourHouses.${key}`);

  const brands = brandsProp || [];

  return (
    <section className="w-full bg-[#01203C] py-[100px]">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-[60px]">
        {/* Header row */}
        <motion.div
          className="flex flex-col md:flex-row md:justify-between md:items-start gap-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex flex-col gap-1 md:max-w-[531px]">
            <div className="flex items-center gap-2">
              <span className="block w-8 h-px bg-white/40" />
              <span className="text-[12px] font-normal text-white font-poppins">
                {oh("eyebrow")}
              </span>
            </div>
            <h2 className="text-[48px] font-normal text-white leading-tight">
              <span className="font-poppins">{oh("headingMain")}</span>
              <br />
              <span className="font-(family-name:--font-fraunces) italic text-[#5394C0]">
                {oh("headingBlue")}
              </span>
            </h2>
          </div>
          <p className="text-[14px] font-normal text-white/90 leading-relaxed font-poppins md:max-w-[353px] md:pt-[88px] line-clamp-2">
            {oh("description")}
          </p>
        </motion.div>

        {/* Brand cards — evenly distributed, no scroll */}
        {brands.length > 0 && (
        <motion.div
          className="flex justify-between items-start"
          dir={isRtl ? "rtl" : "ltr"}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {brands.map((brand) => {
            const name = brand.name;
            const subtitle = brand.desc;
            return (
              <motion.div key={brand.id} variants={staggerItem} className="flex-1">
                <Link
                  href={`/${lang}/brand/${brand.id}`}
                  className="flex flex-col items-center group"
                >
                  <div className="w-[150px] h-[150px] rounded-full overflow-hidden bg-white ring-0 ring-[#5394C0]/40 transition-shadow duration-300 group-hover:ring-4">
                    <img
                      src={brand.image}
                      alt={name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                  </div>

                  <div className="flex flex-col items-center gap-1 pt-[16px] text-center">
                    <div className="flex items-center gap-2">
                      <span className="text-[18px] font-(family-name:--font-fraunces) font-normal text-white leading-tight">
                        {name}
                      </span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={`shrink-0 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180 group-hover:-translate-x-1" : ""}`}
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-[13px] font-normal font-poppins text-[#E6E6E6] line-clamp-2">
                      {subtitle}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
        )}
      </div>
    </section>
  );
}
