"use client";
import 'primereact/resources/themes/lara-light-blue/theme.css';
import React, { use, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "primereact/skeleton";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { getSingleCategory } from "@/services/mainService";
import { updateMetaTag } from "@/utils/seoHelper";
import ShopNowButton from "@/components/ShopNowButton";

const BlogsSectionNew = dynamic(() => import("@/components/BlogsSectionNew"), {
  ssr: false,
  loading: () => null,
});

const CAROUSEL_PRODUCTS_LIMIT = 8;
const PRODUCTS_PER_PAGE = 4;
const AUTO_ROTATE_INTERVAL = 4000;

export default function SingleCategoryPage({ params }) {
  const { t, lang } = useTranslation();
  const isRtl = lang === "ar";
  const BreadcrumbArrow = isRtl ? ArrowLeft : ArrowRight;
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const [categoryData, setCategoryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState(0);
  const [isShopDialogOpen, setIsShopDialogOpen] = useState(false);

  useEffect(() => {
    if (!id) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    getSingleCategory(id)
      .then((res) => {
        if (res && res.category) {
          const category = res.category;
          setCategoryData(category);

          const title = (lang === "ar" ? category.meta_title_ar : category.meta_title_en) || category.banner_title || category.name || "Category";
          const desc = (lang === "ar" ? category.meta_desc_ar : category.meta_desc_en) || category.banner_desc || "";

          document.title = title;
          updateMetaTag("description", desc);

          updateMetaTag("og:title", title);
          updateMetaTag("og:description", desc);
          updateMetaTag("og:type", "website");
          if (category.image) {
            updateMetaTag("og:image", category.image);
            updateMetaTag("twitter:image", category.image);
          }

          updateMetaTag("twitter:title", title);
          updateMetaTag("twitter:description", desc);
          updateMetaTag("twitter:card", "summary");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching single category:", err);
        setLoading(false);
      });
  }, [id, lang]);

  const carouselProducts = categoryData?.products?.slice(0, CAROUSEL_PRODUCTS_LIMIT) ?? [];
  const totalPages = Math.ceil(carouselProducts.length / PRODUCTS_PER_PAGE);

  useEffect(() => {
    if (totalPages <= 1 || isShopDialogOpen) return;
    const timer = setInterval(() => {
      setActivePage((prev) => (prev + 1) % totalPages);
    }, AUTO_ROTATE_INTERVAL);
    return () => clearInterval(timer);
  }, [totalPages, isShopDialogOpen]);

  return (
    <main className="w-full" dir={isRtl ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section className="relative w-full h-[calc(70svh-70px)] overflow-hidden bg-[#01203C]">
        {categoryData?.banner_image && (
          <img
            src={categoryData.banner_image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-10 left-0 right-0 page-width mx-auto px-4 flex flex-col gap-3">
          <div className="flex items-center gap-1 text-sm md:text-base text-white font-poppins">
            <Link href={`/${lang}`} className="hover:underline">
              {t("categoriesPage.breadcrumbHome")}
            </Link>
            <BreadcrumbArrow size={14} />
            <Link href={`/${lang}/categories`} className="hover:underline">
              {t("categoriesPage.breadcrumbCurrent")}
            </Link>
            <BreadcrumbArrow size={14} />
            <span className="font-medium">
              {categoryData ? categoryData.name : <Skeleton width="80px" height="16px" />}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-medium text-white leading-tight max-w-2xl">
            {categoryData ? categoryData.banner_title : <Skeleton width="60%" height="42px" />}
          </h1>
          {categoryData ? (
            <p className="text-base md:text-lg text-white/90 max-w-xl leading-relaxed">
              {categoryData.banner_desc}
            </p>
          ) : (
            <Skeleton width="45%" height="24px" />
          )}
        </div>
      </section>

      {/* Description */}
      <section className="w-full bg-white pt-10 md:pt-14">
        <div className="max-w-[1200px] mx-auto px-4">
          {categoryData ? (
            categoryData.desc && (
              <p className="text-base md:text-lg text-[#6F6F6F] leading-relaxed max-w-3xl">
                {categoryData.desc}
              </p>
            )
          ) : (
            <div className="flex flex-col gap-2 max-w-3xl">
              <Skeleton width="90%" height="20px" />
              <Skeleton width="70%" height="20px" />
            </div>
          )}
        </div>
      </section>

      {/* Products carousel */}
      <section className="w-full bg-white pb-16 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-6 md:gap-8 pt-10 md:pt-14">
          {!loading && carouselProducts.length > 0 ? (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  {carouselProducts
                    .slice(activePage * PRODUCTS_PER_PAGE, activePage * PRODUCTS_PER_PAGE + PRODUCTS_PER_PAGE)
                    .map((product) => (
                      <div
                        key={product.id}
                        className="flex flex-col rounded-2xl border border-[#E0E0E0] bg-white overflow-hidden hover:shadow-md transition-shadow h-full"
                      >
                        <Link href={`/${lang}/product/${product.slug}`}>
                          <div className="w-full aspect-square overflow-hidden">
                            <img
                              src={product.thumbnail}
                              alt={product.name || ""}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </Link>
                        <div className="px-4 py-4 flex flex-col gap-3 flex-1">
                          <Link href={`/${lang}/product/${product.slug}`}>
                            <span className="text-base font-normal text-[#11181F] font-(family-name:--font-fraunces) leading-snug">
                              {product.name || ""}
                            </span>
                          </Link>
                          <ShopNowButton
                            product={product}
                            onOpenChange={setIsShopDialogOpen}
                            className="mt-auto w-full bg-[#0067B1] hover:bg-[#00348D] text-white py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-70"
                          />
                        </div>
                      </div>
                    ))}
                </motion.div>
              </AnimatePresence>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1">
                  {Array.from({ length: totalPages }).map((_, dot) => (
                    <button
                      key={dot}
                      type="button"
                      onClick={() => setActivePage(dot)}
                      aria-label={`Page ${dot + 1}`}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        activePage === dot ? "bg-[#979797]" : "bg-[#EBEBEB]"
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          ) : loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="flex flex-col rounded-2xl border border-[#E0E0E0] overflow-hidden">
                  <Skeleton width="100%" height="100%" className="aspect-square" />
                  <div className="px-4 py-4">
                    <Skeleton width="70%" height="20px" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-[#6F6F6F] py-12">
              {t("categoriesPage.noProducts")}
            </div>
          )}
        </div>
      </section>

      <BlogsSectionNew />
    </main>
  );
}
