"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, ArrowRight, ArrowLeft } from "lucide-react";
import { fadeUp, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";
import WriteReviewModal from "./WriteReviewModal";

const AVATAR_COLORS = ["#FDDCBB", "#BBD6FD", "#BBFDD6", "#D6BBFD", "#FDBBD6"];

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function mapReview(review, index) {
  return {
    comment: review.comment,
    name: review.user_name,
    role: review.user_job_title,
    rating: Math.round(Number(review.rating) || 0),
    initials: getInitials(review.user_name),
    bg: AVATAR_COLORS[index % AVATAR_COLORS.length],
  };
}

function Card({ item }) {
  return (
    <div className="flex-none w-[384px] h-62 bg-[#FDFDFD] border border-[#E2E2E2] rounded-3xl p-8 flex flex-col gap-2.5 transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center gap-[6px]">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 text-[#E4242C] ${i < item.rating ? "fill-[#E4242C]" : "fill-none"}`}
          />
        ))}
      </div>
      <p className="text-[16px] font-poppins font-normal text-[#939393] leading-relaxed line-clamp-3 min-h-19">
        {item.comment}
      </p>
      <div className="flex items-center gap-3 mt-auto">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold text-gray-700 shrink-0"
          style={{ backgroundColor: item.bg }}
        >
          {item.initials}
        </div>
        <div>
          <p className="text-[16px] font-poppins font-semibold text-[#0A0A0A] leading-snug">{item.name}</p>
          {item.role && (
            <p className="text-[14px] font-poppins font-normal text-[#939393]">{item.role}</p>
          )}
        </div>
      </div>
    </div>
  );
}

// Constant px/s speed so the marquee's perceived pace stays the same
// no matter how many reviews the API returns (fixed durations would
// speed up/slow down as row length changes).
const MARQUEE_SPEED_PX_PER_SEC = 40;
const CARD_WIDTH_WITH_GAP = 384 + 24;

function marqueeDuration(itemCount) {
  return (itemCount * CARD_WIDTH_WITH_GAP) / MARQUEE_SPEED_PX_PER_SEC;
}

export default function TestimonialsSection({ reviews }) {
  const { t, lang } = useTranslation();
  const isRtl = lang === "ar";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const mapped = (reviews || []).map(mapReview);
  if (mapped.length === 0) return null;

  const mid = Math.ceil(mapped.length / 2);
  const row1 = mapped.slice(0, mid);
  const row2 = mapped.slice(mid).length > 0 ? mapped.slice(mid) : row1;

  return (
    <section className="py-[100px] bg-[#F9F9F9] overflow-hidden">
      {/* Header */}
      <motion.div
        className="page-width mx-auto px-4 lg:px-[100px] flex items-end justify-between gap-4"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-[#6F6F6F]" />
            <span className="text-[12px] font-poppins font-normal text-[#6F6F6F] uppercase tracking-widest">
              {t("home.testimonials.eyebrow")}
            </span>
          </div>
          <h2 className="text-[48px] font-normal text-[#11181F] leading-tight font-poppins">
            <span className="font-(family-name:--font-fraunces) italic text-[#E4242C]">
              {t("home.testimonials.headingRed")}
            </span>{" "}
            {t("home.testimonials.headingAfterLine1")}
            <br />
            {t("home.testimonials.headingAfterLine2")}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setIsReviewModalOpen(true)}
          className="flex items-center gap-2 text-sm font-poppins font-normal text-[#11181F] hover:opacity-70 transition-opacity shrink-0 mb-2 cursor-pointer"
        >
          {t("home.testimonials.writeReview")}
          <ArrowIcon className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </motion.div>

      {/* Row 1 — scrolls left */}
      <div className="mb-6 mt-10 marquee-pausable">
        <div
          className="flex animate-marquee w-max"
          style={{ animationDuration: `${marqueeDuration(row1.length)}s` }}
        >
          {[...row1, ...row1].map((item, i) => (
            <div key={i} className="pe-6">
              <Card item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="marquee-pausable">
        <div
          className="flex animate-marquee-reverse w-max"
          style={{ animationDuration: `${marqueeDuration(row2.length)}s` }}
        >
          {[...row2, ...row2].map((item, i) => (
            <div key={i} className="pe-6">
              <Card item={item} />
            </div>
          ))}
        </div>
      </div>

      <WriteReviewModal isOpen={isReviewModalOpen} onClose={() => setIsReviewModalOpen(false)} />
    </section>
  );
}
