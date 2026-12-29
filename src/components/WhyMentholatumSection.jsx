"use client";
import React from "react";
import { Globe2, FlaskConical, Users } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

const FEATURES = [
  { key: "globalExpertise", Icon: Globe2 },
  { key: "effectiveFormulations", Icon: FlaskConical },
  { key: "trustedWorldwide", Icon: Users },
];

export default function WhyMentholatumSection() {
  const { t } = useTranslation();
  const bs = (key) => t(`home.whyMentholatum.${key}`);

  return (
    <section className="w-full py-[100px] bg-[#F9F9F9]">
      <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-[60px]">

        {/* Header */}
        <motion.div
          className="flex flex-col gap-[4px] max-w-[760px]"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-[8px]">
            <span className="w-[32px] h-px bg-[#6F6F6F] shrink-0" />
            <span className="text-[12px] font-normal text-[#6F6F6F] font-poppins">
              {bs("eyebrow")}
            </span>
          </div>

          {/* Heading — two lines, last word red italic Fraunces */}
          <h2 className="text-[48px] font-normal text-[#11181F] leading-normal font-poppins">
            {bs("headingLine1")}
            <br />
            {bs("headingLine2Before")}{" "}
            <span className="font-(family-name:--font-fraunces) italic text-[#E4242C]">
              {bs("headingRed")}
            </span>
          </h2>
        </motion.div>

        {/* Feature cards — single bordered container, divided horizontally */}
        <motion.div
          className="flex rounded-[28px] border border-[#E2E2E2] overflow-hidden"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {FEATURES.map(({ key, Icon }, i) => (
            <motion.div
              key={key}
              variants={staggerItem}
              className={`flex-1 flex flex-col gap-[20px] px-[40px] py-[40px] ${
                i < FEATURES.length - 1 ? "border-r border-[#F0F0F0]" : ""
              }`}
            >
              {/* Icon box */}
              <div className="w-[48px] h-[48px] rounded-[12px] bg-[#035CAB] flex items-center justify-center shrink-0">
                <Icon size={24} color="white" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <span className="text-[24px] font-normal text-[#11181F] font-(family-name:--font-fraunces) leading-[1.35]">
                {bs(`features.${key}.title`)}
              </span>

              {/* Description */}
              <p className="text-[14px] font-normal text-[#6F6F6F] font-poppins leading-relaxed">
                {bs(`features.${key}.description`)}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
