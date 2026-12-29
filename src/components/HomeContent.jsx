"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import HeroBackground from "./HeroBackground";
import TrustBar from "./TrustBar";
import StatsSection from "./StatsSection";
import ShopByNeedSection from "./ShopByNeedSection";
import SymptomFinderSection from "./SymptomFinderSection";
import OurHousesSection from "./OurHousesSection";
import BestSellersSection from "./BestSellersSection";
import WhyMentholatumSection from "./WhyMentholatumSection";
import VideoHighlightSection from "./VideoHighlightSection";
import { staggerContainer, staggerItem } from "../lib/animations";
import { useTranslation } from "../context/LanguageContext";
import { getHomeData } from "../services/mainService";

// Code-split JS but keep in static HTML for SEO
const FeaturesSection = dynamic(() => import("./FeaturesSection"));
const AboutSection = dynamic(() => import("./AboutSection"));

// Fully deferred — not needed for initial paint or SEO
const DecorativeHero = dynamic(() => import("./HeroBackground"), {
  ssr: false,
  loading: () => <div className="my-9 w-full h-[50vh] md:h-[70vh] lg:h-[90vh]" />,
});
const BlogsSectionNew = dynamic(() => import("./BlogsSectionNew"), {
  ssr: false,
  loading: () => null,
});
const CtaBannerSection = dynamic(() => import("./CtaBannerSection"), {
  ssr: false,
  loading: () => null,
});
const VideosSection = dynamic(() => import("./VideosSection"), {
  ssr: false,
  loading: () => null,
});
const CustomerStoriesSection = dynamic(() => import("./CustomerStoriesSection"), {
  ssr: false,
  loading: () => null,
});
const TestimonialsSection = dynamic(() => import("./TestimonialsSection"), {
  ssr: false,
  loading: () => null,
});

export default function HomeContent() {
  const { t, lang } = useTranslation();
  const [homeData, setHomeData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getHomeData()
      .then((data) => {
        if (isMounted) setHomeData(data);
      })
      .catch((err) => {
        console.error("Failed to fetch home data:", err);
        if (isMounted) setHomeData(null);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="relative">
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#0067B1]"></div>
        </div>
      )}

      {/* Above fold — always in initial HTML */}
      <HeroBackground
        bgImage={lang === "ar" ? "/images/background-rtl.webp" : "/images/background.webp"}
        isHome={true}
      >
        <motion.div
          className="flex flex-col gap-6 max-w-xl"
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.span
            variants={staggerItem}
            className="inline-flex items-center self-start px-3.5 py-2 rounded-full text-sm text-white bg-white/15 border border-white/20 backdrop-blur-sm"
          >
            {t("home.hero.badge")}
          </motion.span>

          {/* Headline */}
          <motion.h1 variants={staggerItem} className="text-4xl md:text-5xl lg:text-6xl leading-tight text-white">
            {(t("home.hero.headlineParts") || ["Feel", "Move", "Live"]).map((word, i, arr) => (
              <span key={i}>
                {word}{" "}
                <span className="font-(family-name:--font-fraunces) italic font-normal text-[#D9E7F2]">
                  {t("home.hero.headlineItalic")}
                </span>
                {i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </motion.h1>

          {/* Subtext */}
          <motion.p variants={staggerItem} className="text-base md:text-lg text-white/90 leading-relaxed">
            {t("home.hero.subtext")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={staggerItem} className="flex flex-wrap gap-4 mt-2">
            <Link
              href={`/${lang}/shop`}
              className="px-7 py-3 rounded-full bg-[#0067B1] text-white text-base font-semibold hover:bg-[#00348D] transition-colors"
            >
              {t("home.hero.shopBtn")}
            </Link>
            <Link
              href={`/${lang}/contact`}
              className="px-7 py-3 rounded-full border border-white text-white text-base font-semibold hover:bg-white/10 transition-colors"
            >
              {t("home.hero.contactBtn")}
            </Link>
          </motion.div>
        </motion.div>
      </HeroBackground>

      <TrustBar />

      <StatsSection />

      <ShopByNeedSection categories={homeData?.categories} />

      <SymptomFinderSection />

      <OurHousesSection brands={homeData?.brands} />

      <BestSellersSection products={homeData?.trusted_products} brands={homeData?.brands} />

      <WhyMentholatumSection />

      <VideoHighlightSection />

      <CustomerStoriesSection />
      <TestimonialsSection reviews={homeData?.reviews} />
      <BlogsSectionNew blogsData={homeData?.blogs} skipOwnFetch />
      <CtaBannerSection />

      {/* OLD DATA */}

      {/* Below fold — code-split JS, content still in static HTML */}
      {/* <div className="w-full mx-auto">
        <FeaturesSection />
      </div> */}

      {/* Decorative separator — deferred, not in HTML */}
      {/* <section className="my-9">
        <DecorativeHero bgImage="https://cdn.mentholatumarabia.com/web/home-df.webp" />
      </section> */}

      {/* API-driven and interactive — fully deferred */}
     
{/* 
      <VideosSection />

    

      <div className="page-width mx-auto px-4">
        <AboutSection />
      </div> */}
    </main>
  );
}
