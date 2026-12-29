"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Filter, ArrowUpDown } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";
import { useTranslation } from "@/context/LanguageContext";
import { getCategories, getDashboardProducts } from "@/services/mainService";

const PRODUCTS_LIMIT = 8;

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function CategoriesClient() {
  const { t, lang } = useTranslation();
  const isRtl = lang === "ar";
  const BreadcrumbArrow = isRtl ? ArrowLeft : ArrowRight;

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getCategories()
      .then((data) => {
        if (isMounted) setCategories(data?.categories || []);
      })
      .catch(() => {
        if (isMounted) setCategories([]);
      })
      .finally(() => {
        if (isMounted) setCategoriesLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [lang]);

  useEffect(() => {
    let isMounted = true;
    getDashboardProducts()
      .then((data) => {
        if (isMounted) {
          const all = Array.isArray(data) ? data : data?.products ?? [];
          setProducts(shuffle(all).slice(0, PRODUCTS_LIMIT));
        }
      })
      .catch(() => {
        if (isMounted) setProducts([]);
      })
      .finally(() => {
        if (isMounted) setProductsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const isLoading = categoriesLoading || productsLoading;

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#0067B1]"></div>
      </div>
    );
  }

  return (
    <main className="w-full" dir={isRtl ? "rtl" : "ltr"}>
      {/* Banner + breadcrumb */}
      <section className="relative w-full h-[calc(70svh-70px)] overflow-hidden">
        <Image
          src="/images/categories-page/banner.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[center_30%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-10 left-0 right-0 page-width mx-auto px-4">
          <div className="flex items-center gap-1 text-sm md:text-base text-white font-poppins">
            <Link href={`/${lang}`} className="hover:underline">
              {t("categoriesPage.breadcrumbHome")}
            </Link>
            <BreadcrumbArrow size={14} />
            <span className="font-medium">{t("categoriesPage.breadcrumbCurrent")}</span>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="w-full bg-white py-10 md:py-14">
        <motion.div
          className="max-w-[1200px] mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          variants={staggerContainer(0.05)}
          initial="hidden"
          animate="visible"
        >
          {categories.map(({ id, name, image }) => (
            <motion.div key={id} variants={staggerItem}>
              <Link
                href={`/${lang}/categories/${id}`}
                className="relative block w-full aspect-square rounded-2xl overflow-hidden group"
              >
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 45vw, 282px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 text-white text-base md:text-lg font-medium leading-tight font-poppins">
                  {name}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Products */}
      <section className="w-full bg-white pb-16 md:pb-20">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-6 md:gap-8">
          <motion.div
            className="flex items-center justify-between"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="flex items-center gap-1 text-sm text-[#6F6F6F] font-poppins">
              <span>{t("categoriesPage.collection")}</span>
              <span>
                {products.length} {t("categoriesPage.productsSuffix")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={t("categoriesPage.sort")}
                className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#6F6F6F] text-[#6F6F6F] hover:bg-[#F5F5F5] transition-colors"
              >
                <ArrowUpDown size={16} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label={t("categoriesPage.filter")}
                className="flex items-center justify-center w-10 h-10 rounded-lg border border-[#6F6F6F] text-[#6F6F6F] hover:bg-[#F5F5F5] transition-colors"
              >
                <Filter size={16} strokeWidth={1.5} />
              </button>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            variants={staggerContainer(0.05)}
            initial="hidden"
            animate="visible"
          >
            {products.map((product) => {
              const name = lang === "ar" ? product.name_ar : product.name_en;
              const brandName = lang === "ar" ? product.brand?.name_ar : product.brand?.name_en;
              const slug = lang === "ar" ? product.slug_ar : product.slug_en;
              return (
                <motion.div key={product.id} variants={staggerItem}>
                  <Link
                    href={`/${lang}/product/${slug}`}
                    className="flex flex-col rounded-2xl border border-[#E0E0E0] bg-white overflow-hidden hover:shadow-md transition-shadow h-full"
                  >
                    <div className="w-full aspect-square overflow-hidden">
                      <img
                        src={product.thumbnail}
                        alt={name || ""}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-4 py-4 flex flex-col gap-1">
                      <span className="text-xs font-normal text-[#6F6F6F] font-poppins">
                        {brandName || ""}
                      </span>
                      <span className="text-base font-normal text-[#11181F] font-(family-name:--font-fraunces) leading-snug">
                        {name || ""}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
