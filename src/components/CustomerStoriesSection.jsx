"use client";
import React, { useRef, useState } from "react";
import { m } from "framer-motion";
import { Play, ShoppingBag } from "lucide-react";
import { fadeUp, viewportOnce } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";

const videoCards = [
  {
    videoSrc: "https://cdn.mentholatumarabia.com/videos/rohotoVideo.mp4",
    titleKey: "home.customerStories.card1Title",
  },
  {
    videoSrc: "https://cdn.mentholatumarabia.com/videos/deepHeatVideo.mp4",
    titleKey: "home.customerStories.card2Title",
  },
  {
    videoSrc: "https://cdn.mentholatumarabia.com/videos/deepFreezeVideo.mp4",
    titleKey: "home.customerStories.card3Title",
  },
];

function VideoCard({ card, className }) {
  const { t } = useTranslation();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  function handlePlay(e) {
    e.stopPropagation();
    setPlaying(true);
    videoRef.current?.play();
  }

  function handlePause() {
    setPlaying(false);
    videoRef.current?.pause();
  }

  return (
    <div className={`relative rounded-3xl overflow-hidden bg-gray-900 ${className}`}>
      {/* CDN video — first frame shows naturally as thumbnail */}
      <video
        ref={videoRef}
        src={card.videoSrc}
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
        onEnded={() => setPlaying(false)}
      />

      {/* Overlay */}
      {!playing && <div className="absolute inset-0 bg-black/30" />}

      {/* Shopping bag */}
      <div className="absolute top-4 end-4 w-10 h-10 bg-black/30 rounded-full flex items-center justify-center backdrop-blur-sm z-10">
        <ShoppingBag className="w-5 h-5 text-white" strokeWidth={1.5} />
      </div>

      {/* Play / Pause button */}
      <button
        onClick={playing ? handlePause : handlePlay}
        aria-label={playing ? "Pause" : t(card.titleKey)}
        className="absolute inset-0 flex items-center justify-center z-10 group/btn"
      >
        <div className={`w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg transition-opacity duration-200 ${playing ? "opacity-0 group-hover/btn:opacity-100" : "opacity-100"}`}>
          {playing ? (
            <span className="flex gap-1">
              <span className="w-1.5 h-5 bg-[#0067B1] rounded-full" />
              <span className="w-1.5 h-5 bg-[#0067B1] rounded-full" />
            </span>
          ) : (
            <Play className="w-6 h-6 text-[#0067B1] fill-[#0067B1] ml-0.5" />
          )}
        </div>
      </button>

      {/* Bottom progress bar */}
      {!playing && (
        <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-black/80 to-transparent flex items-center px-4 gap-3 z-10">
          <Play className="w-4 h-4 text-white fill-white shrink-0" />
          <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div className="w-1/4 h-full bg-white rounded-full" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function CustomerStoriesSection() {
  const { t } = useTranslation();

  return (
    <section className="py-[100px] bg-white w-full overflow-hidden">
      <div className="page-width mx-auto px-4 lg:px-[100px]">
        {/* Header */}
        <m.div
          className="mb-[60px]"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-[#6F6F6F]" />
            <span className="text-[12px] font-poppins font-normal text-[#6F6F6F] uppercase tracking-widest">
              {t("home.customerStories.eyebrow")}
            </span>
          </div>
          <h2 className="text-[48px] font-normal text-[#11181F] leading-tight font-poppins">
            {t("home.customerStories.headingBefore")}{" "}
            <span className="font-(family-name:--font-fraunces) italic text-[#E4242C]">
              {t("home.customerStories.headingRed")}
            </span>
          </h2>
        </m.div>

        {/* Desktop grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {videoCards.map((card, idx) => (
            <m.div
              key={idx}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="aspect-[2/3] cursor-pointer"
            >
              <VideoCard card={card} className="w-full h-full transition-shadow duration-300 hover:shadow-xl" />
            </m.div>
          ))}
        </div>

        {/* Mobile horizontal scroll */}
        <div className="block lg:hidden">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 scrollbar-hide">
            {videoCards.map((card, idx) => (
              <div key={idx} className="flex-none w-[72vw] snap-center aspect-[2/3] cursor-pointer">
                <VideoCard card={card} className="w-full h-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-1.5 mt-8">
          <div className="w-2 h-2 rounded-full bg-[#979797]" />
          <div className="w-2 h-2 rounded-full bg-[#EBEBEB]" />
        </div>
      </div>
    </section>
  );
}
