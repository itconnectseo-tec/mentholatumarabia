"use client";
import React from "react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

export default function StatsSection() {
  const { t } = useTranslation();
  const stats = t("home.stats") || [
    { value: "130+", label: "Years of Experience" },
    { value: "150M+", label: "People Served" },
    { value: "40+", label: "Countries" },
  ];

  return (
    <section className="w-full border-y border-[#E6E6E6] py-[70px] px-[120px]">
      <motion.div
        className="page-width mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8"
        variants={staggerContainer(0.15)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {stats.map((stat, i) => (
          <motion.div key={i} variants={staggerItem} className="flex flex-col gap-2 items-center sm:items-start text-center sm:text-start">
            <span className="font-(family-name:--font-fraunces) text-[80px] leading-none font-normal text-[#E4242C]">
              {stat.value}
            </span>
            <span className="text-base text-[#6F6F6F]">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
