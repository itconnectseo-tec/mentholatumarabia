"use client";
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primeicons/primeicons.css';
import React, { use, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "primereact/skeleton";
import { Dialog } from "primereact/dialog";
import {
  Star,
  ArrowRight,
  ArrowLeft,
  Play,
  Plus,
  X,
} from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";
import { useCountry } from "@/context/CountryContext";
import { getSingleProduct } from "@/services/mainService";
import { updateMetaTag, injectSchemaMarkup } from "@/utils/seoHelper";
import WriteReviewModal from "@/components/WriteReviewModal";
import { fadeUp, fadeIn, staggerContainer, staggerItem, viewportOnce } from "@/lib/animations";

function StarRow({ count = 5, filled = 5, size = 18 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < filled ? "fill-[#E4242C] text-[#E4242C]" : "fill-[#E5E5E5] text-[#E5E5E5]"}
        />
      ))}
    </div>
  );
}

export default function ProductDetailPage({ params }) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;
  const { t, lang } = useTranslation();
  const { selectedCountry } = useCountry();
  const isRtl = lang === "ar";
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const [productDetails, setProductDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [geoData, setGeoData] = useState(null);

  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState("details");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const [showCountriesDialog, setShowCountriesDialog] = useState(false);
  const [selectedProductCountries, setSelectedProductCountries] = useState([]);
  const [selectedProductName, setSelectedProductName] = useState("");

  const [showBuyLinksDialog, setShowBuyLinksDialog] = useState(false);
  const [buyLinks, setBuyLinks] = useState([]);
  const [selectedBuyCountry, setSelectedBuyCountry] = useState("");

  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const geo = localStorage.getItem("geo");
      if (geo) {
        try {
          setGeoData(JSON.parse(geo));
        } catch (e) {
          setGeoData(geo);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setActiveImage(0);
    window.scrollTo({ top: 0, behavior: "instant" });
    getSingleProduct(slug)
      .then((res) => {
        setProductDetails(res);
        setLoading(false);

        if (res?.product) {
          const product = res.product;

          document.title = `${product.meta_title || product.name}`;

          const description = product.meta_description || product.details || product.description;
          updateMetaTag('description', description);

          if (product.meta_keywords) {
            updateMetaTag('keywords', product.meta_keywords);
          }

          updateMetaTag('og:title', product.meta_title || product.name);
          updateMetaTag('og:description', description);
          updateMetaTag('og:image', product.main_image || product.thumbnail || product.images?.[0]);
          updateMetaTag('og:url', window.location.href);
          updateMetaTag('og:type', 'product');

          updateMetaTag('twitter:title', product.meta_title || product.name);
          updateMetaTag('twitter:description', description);
          updateMetaTag('twitter:image', product.main_image || product.thumbnail);
          updateMetaTag('twitter:card', 'summary_large_image');

          const pageUrl = `https://www.mentholatumarabia.com/${lang}/product/${slug}/`;

          injectSchemaMarkup({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.meta_title || product.name,
            description,
            image: product.main_image || product.thumbnail || product.images?.[0],
            url: pageUrl,
            brand: {
              "@type": "Brand",
              name: product.brand?.name || "Mentholatum",
            },
            offers: {
              "@type": "Offer",
              url: pageUrl,
              availability: "https://schema.org/InStock",
              priceCurrency: "AED",
            },
          }, "product");

          injectSchemaMarkup({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `https://www.mentholatumarabia.com/${lang}/` },
              { "@type": "ListItem", position: 2, name: "Shop", item: `https://www.mentholatumarabia.com/${lang}/shop/` },
              { "@type": "ListItem", position: 3, name: product.name, item: pageUrl },
            ],
          }, "breadcrumb");
        }
      })
      .catch((err) => {
        console.error("Error loading product:", err);
        setLoading(false);
      });
  }, [slug]);

  const hasAnyPurchaseOption = (product) => {
    if (!product || !product.countries) return false;
    return product.countries.some(
      (c) => c.pivot?.where_to_buy_link || c.pivot?.available_in_pharmacies === 1
    );
  };

  const filterDuplicateCountries = (countriesList) => {
    const seen = new Set();
    return (countriesList || []).filter((c) => {
      if (seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
  };

  const parseAndDeduplicateLinks = (linkData) => {
    if (!linkData) return [];

    let parsedArray = [];

    if (Array.isArray(linkData)) {
      for (const item of linkData) {
        if (typeof item === 'string') {
          if (item.startsWith('[') || item.startsWith('{')) {
            try {
              const parsed = JSON.parse(item);
              if (Array.isArray(parsed)) {
                parsedArray = parsedArray.concat(parsed);
              } else {
                parsedArray.push(item);
              }
            } catch (e) {
              parsedArray.push(item);
            }
          } else {
            parsedArray.push(item);
          }
        } else {
          parsedArray.push(item);
        }
      }
    } else if (typeof linkData === 'string') {
      try {
        const parsed = JSON.parse(linkData);
        if (Array.isArray(parsed)) {
          parsedArray = parsed;
        } else if (typeof parsed === 'string') {
          try {
            const innerParsed = JSON.parse(parsed);
            if (Array.isArray(innerParsed)) {
              parsedArray = innerParsed;
            } else {
              parsedArray.push(parsed);
            }
          } catch (e) {
            parsedArray.push(parsed);
          }
        } else {
          parsedArray.push(parsed);
        }
      } catch (e) {
        const urlRegex = /(https?:\/\/[^\s"',\]]+)/g;
        const matches = linkData.match(urlRegex);
        if (matches) {
          parsedArray = matches;
        } else {
          console.error("Error parsing links:", e);
        }
      }
    }

    const cleanUrls = parsedArray
      .filter(item => typeof item === 'string' && item.trim() !== '')
      .map(url => url.replace(/\\\//g, '/').replace(/\\"/g, ''));

    return [...new Set(cleanUrls)];
  };

  const getRetailerName = (url) => {
    try {
      const domain = new URL(url).hostname.replace('www.', '');
      const name = domain.split('.')[0];
      return name.charAt(0).toUpperCase() + name.slice(1);
    } catch (e) {
      return "Buy Now";
    }
  };

  const handleWhereToBuy = () => {
    if (!productDetails || !productDetails.product) return;
    const product = productDetails.product;

    const contextCountryName = selectedCountry?.apiName || selectedCountry?.name;
    const geoCountry = geoData?.country;
    const geoCountryCode = geoData?.countryCode;
    const userCountry = contextCountryName || geoCountry;
    const userCountryCode = contextCountryName ? null : geoCountryCode;

    if (userCountry) {
      if (product.countries && product.countries.length > 0) {
        const matchingCountry = product.countries.find(
          (c) =>
            c.name_en === userCountry ||
            c.name_ar === userCountry ||
            c.name_en?.includes(userCountry) ||
            (userCountryCode && c.name_en?.includes(userCountryCode))
        );

        if (matchingCountry) {
          const linkData = matchingCountry.pivot?.where_to_buy_link;
          const links = parseAndDeduplicateLinks(linkData);

          if (links.length === 1) {
            window.open(links[0], "_blank");
            return;
          }

          if (links.length > 1) {
            setBuyLinks(links);
            setSelectedBuyCountry(matchingCountry.name_en);
            setShowBuyLinksDialog(true);
            return;
          }

          setSelectedProductCountries([matchingCountry]);
          setSelectedProductName(product.name);
          setShowCountriesDialog(true);
          return;
        }
      }
    }

    const uniqueCountries = filterDuplicateCountries(product.countries || []);
    setSelectedProductCountries(uniqueCountries);
    setSelectedProductName(product.name);
    setShowCountriesDialog(true);
  };

  const hasAvailableCountries = useMemo(() => {
    return selectedProductCountries.some(
      (c) => c.pivot?.where_to_buy_link || c.pivot?.available_in_pharmacies === 1
    );
  }, [selectedProductCountries]);

  const sanitizeAnswer = (answer) => {
    if (!answer) return "";
    return answer
      .replace(/&nbsp;/g, " ")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .trim();
  };

  const getVideoSrc = (video) => {
    if (typeof video === "string") return video;
    return video?.url || video?.video || video?.link || video?.path || "";
  };

  const getVideoThumb = (video, fallback) => {
    if (typeof video === "string") return fallback;
    return video?.thumbnail || video?.poster || video?.image || fallback;
  };

  if (loading || !productDetails?.product) {
    return (
      <main className="w-full mx-auto">
        <section className="page-width mx-auto px-4 py-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-[60px]">
            <div className="flex flex-col gap-8">
              <Skeleton height="400px" className="rounded-[32px]" />
              <div className="flex gap-4">
                <Skeleton height="107px" width="110px" className="rounded-2xl" />
                <Skeleton height="107px" width="110px" className="rounded-2xl" />
                <Skeleton height="107px" width="110px" className="rounded-2xl" />
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <Skeleton height="40px" width="70%" />
              <Skeleton height="20px" width="40%" />
              <Skeleton height="80px" width="100%" />
              <Skeleton height="50px" width="180px" className="rounded-full" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  const { product, faqs = [], relatedProducts = [] } = productDetails;

  const galleryImages = (product.images?.length ? product.images : [product.main_image, product.thumbnail].filter(Boolean));
  const activeImageSrc = galleryImages[activeImage] || galleryImages[0];

  const features = product.features || [];
  const benefitItems = product.benefits?.items || [];
  const areaItems = product.suitable_areas || [];
  const steps = [...(product.how_it_works || [])].sort((a, b) => (a.step || 0) - (b.step || 0));
  const videos = product.videos || [];
  const reviews = product.reviews || [];

  const reviewsTotal = reviews.length;
  const reviewsAverage = reviewsTotal
    ? reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / reviewsTotal
    : 0;
  const reviewsBreakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(Number(r.rating) || 0) === stars).length;
    return {
      stars,
      count,
      percent: reviewsTotal ? Math.round((count / reviewsTotal) * 100) : 0,
    };
  });

  const goPrev = () =>
    setActiveImage((i) => (i - 1 + galleryImages.length) % galleryImages.length);
  const goNext = () => setActiveImage((i) => (i + 1) % galleryImages.length);

  return (
    <main className="w-full mx-auto" dir={isRtl ? "rtl" : "ltr"}>
      {/* Breadcrumb */}
      <div className="page-width mx-auto px-4 py-3">
        <div className="flex items-center gap-1 text-sm text-[#11181F]">
          <Link href={`/${lang}`} className="hover:underline">
            {t("productDetail.breadcrumb.home")}
          </Link>
          {product.brand?.name && (
            <>
              <BackArrow size={14} className="text-[#11181F] rotate-180" />
              <Link href={`/${lang}/brand/${product.brand.id}`} className="hover:underline">
                {product.brand.name}
              </Link>
            </>
          )}
          <BackArrow size={14} className="text-[#11181F] rotate-180" />
          <span className="font-medium">{product.name}</span>
        </div>
      </div>

      {/* Product hero */}
      <section className="page-width mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-[60px]">
          {/* Gallery */}
          <div className="flex flex-col gap-8">
            <div className="relative bg-[#FAFAFA] rounded-[32px] w-full aspect-[597/480] flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                {activeImageSrc && (
                  <motion.div
                    key={activeImageSrc}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      loading="lazy"
                      src={activeImageSrc}
                      alt={product.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 597px"
                      className="object-contain p-10"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {galleryImages.length > 1 && (
              <div className="flex items-center gap-4">
                <button
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="shrink-0 w-7 h-7 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <BackArrow size={16} className="text-[#11181F]" />
                </button>

                <div className="flex gap-4 overflow-x-auto scrollbar-none">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative shrink-0 w-[110px] h-[107px] rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                        activeImage === idx ? "border-[#11181F]" : "border-transparent"
                      }`}
                    >
                      <Image
                        loading="lazy"
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        fill
                        sizes="110px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>

                <button
                  onClick={goNext}
                  aria-label="Next image"
                  className="shrink-0 w-7 h-7 rounded-full bg-[#035CAB] flex items-center justify-center hover:bg-[#00348D] transition-colors cursor-pointer"
                >
                  <ForwardArrow size={16} className="text-white" />
                </button>
              </div>
            )}

            {/* Accordion */}
            <div className="flex flex-col">
              {product.details && (
                <>
                  <button
                    onClick={() =>
                      setOpenAccordion(openAccordion === "details" ? null : "details")
                    }
                    className="w-full flex items-center justify-between py-4 cursor-pointer"
                  >
                    <span className="text-xl font-medium text-[#11181F] font-poppins">
                      {t("productDetail.accordion.details")}
                    </span>
                    <Plus
                      size={20}
                      className={`text-[#11181F] transition-transform ${
                        openAccordion === "details" ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === "details" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="pb-4 text-[#6F6F6F] font-poppins leading-relaxed prose max-w-none"
                          dangerouslySetInnerHTML={{ __html: product.details }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}

              {product.returns_and_exchanges && (
                <>
                  <button
                    onClick={() =>
                      setOpenAccordion(openAccordion === "returns" ? null : "returns")
                    }
                    className="w-full flex items-center justify-between py-4 border-t border-[#E5E5E5] cursor-pointer"
                  >
                    <span className="text-xl font-medium text-[#11181F] font-poppins">
                      {t("productDetail.accordion.returns")}
                    </span>
                    <Plus
                      size={20}
                      className={`text-[#11181F] transition-transform ${
                        openAccordion === "returns" ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordion === "returns" && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="pb-4 text-[#6F6F6F] font-poppins leading-relaxed prose max-w-none"
                          dangerouslySetInnerHTML={{ __html: product.returns_and_exchanges }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>
          </div>

          {/* Details */}
          <motion.div
            className="flex flex-col gap-10"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-4">
                <h1 className="text-[32px] font-semibold text-black font-poppins">
                  {product.name}
                </h1>
                {reviewsTotal > 0 && (
                  <div className="flex items-center gap-1">
                    <StarRow filled={Math.round(reviewsAverage)} />
                    <span className="text-sm text-[#919191] font-poppins ms-1">
                      ({reviewsTotal})
                    </span>
                  </div>
                )}
              </div>
              {product.description && (
                <div
                  className="text-lg text-[#6F6F6F] font-poppins leading-relaxed prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
              )}
            </div>

            {/* Feature grid */}
            {features.length > 0 && (
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 gap-3"
                variants={staggerContainer(0.06)}
                initial="hidden"
                animate="visible"
              >
                {features.map((feature, idx) => (
                  <motion.div
                    key={feature.id || idx}
                    variants={staggerItem}
                    className="bg-[#F9F9F9] rounded-2xl py-3 px-3 flex flex-col items-center gap-3 text-center"
                  >
                    <div className="w-[38px] h-[38px] rounded-full bg-white border border-[#11181F] flex items-center justify-center">
                      <i className={`pi ${feature.icon || "pi-check"} text-[#11181F]`} style={{ fontSize: 18 }} />
                    </div>
                    <span className="text-sm text-[#11181F] font-poppins">
                      {feature.title}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            <button
              onClick={handleWhereToBuy}
              disabled={!hasAnyPurchaseOption(product)}
              className={`w-full transition-colors text-white rounded-full py-4 text-lg font-poppins ${
                hasAnyPurchaseOption(product)
                  ? "bg-[#035CAB] hover:bg-[#00348D] cursor-pointer"
                  : "bg-gray-400 cursor-not-allowed opacity-70"
              }`}
            >
              {t("productDetail.shopNow")}
            </button>

            {/* See it in action */}
            {videos.length > 0 && (
              <div className="flex flex-col gap-6">
                <h2 className="text-[30px] text-[#11181F] font-(family-name:--font-fraunces)">
                  {t("productDetail.seeInAction")}
                </h2>
                <motion.div
                  className="flex gap-2 overflow-x-auto scrollbar-none pb-2"
                  variants={staggerContainer(0.06)}
                  initial="hidden"
                  animate="visible"
                >
                  {videos.map((video, idx) => {
                    const thumb = getVideoThumb(video, product.thumbnail);
                    return (
                      <motion.button
                        key={idx}
                        variants={staggerItem}
                        onClick={() => setActiveVideo(getVideoSrc(video))}
                        whileHover="hover"
                        initial="rest"
                        animate="rest"
                        className="relative shrink-0 w-[121px] h-[193px] rounded-2xl overflow-hidden cursor-pointer"
                      >
                        {thumb && (
                          <Image
                            loading="lazy"
                            src={thumb}
                            alt={`${product.name} video ${idx + 1}`}
                            fill
                            sizes="121px"
                            className="object-cover"
                          />
                        )}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                            transition={{ duration: 0.15, ease: "easeOut" }}
                            className="w-[50px] h-[50px] rounded-full bg-white flex items-center justify-center"
                          >
                            <Play size={22} className="text-[#11181F] ms-0.5" fill="currentColor" />
                          </motion.div>
                        </div>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Why You'll Love It */}
      {benefitItems.length > 0 && (
        <section className="relative py-24 px-6 lg:px-[120px]">
          <Image
            src={product.benefits?.background_image || "/images/product-detail/love-it-bg.png"}
            alt=""
            fill
            sizes="100vw"
            className="object-cover -z-10"
          />
          <div className="absolute inset-0 bg-black/30 -z-10" />
          <div className="page-width mx-auto flex flex-col gap-10">
            <motion.h2
              className="text-[48px] text-white font-(family-name:--font-fraunces)"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {t("productDetail.loveIt.heading")}
            </motion.h2>
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {benefitItems.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  variants={staggerItem}
                  className="bg-black/36 border border-[#212121] rounded-2xl px-6 py-8 flex flex-col gap-4"
                >
                  <i className={`pi ${item.icon || "pi-check-circle"} text-white`} style={{ fontSize: 32 }} />
                  <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-semibold text-white font-(family-name:--font-fraunces)">
                      {item.title}
                    </h3>
                    <p className="text-white/90 font-poppins leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Suitable For These Areas */}
      {areaItems.length > 0 && (
        <section className="bg-[#F9F9F9] py-24 px-6 lg:px-[120px]">
          <div className="page-width mx-auto flex flex-col gap-[60px]">
            <motion.div
              className="flex flex-col gap-1"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <div className="flex items-center gap-2">
                <span className="w-8 h-px bg-[#6F6F6F]" />
                <span className="text-xs text-[#6F6F6F] font-poppins uppercase tracking-wide">
                  {t("productDetail.areas.eyebrow")}
                </span>
              </div>
              <h2 className="text-[48px] text-[#11181F] font-poppins">
                {t("productDetail.areas.heading")}
              </h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {areaItems.map((area, idx) => (
                <motion.div
                  key={area.id || idx}
                  variants={staggerItem}
                  className="relative rounded-2xl overflow-hidden aspect-[282/300] bg-white border border-gray-100"
                >
                  {area.image ? (
                    <>
                      <Image
                        loading="lazy"
                        src={area.image}
                        alt={area.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 282px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className="absolute bottom-4 start-4 text-xl font-medium text-white font-poppins">
                        {area.title}
                      </span>
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <span className="text-xl font-medium text-[#11181F] font-poppins text-center">
                        {area.title}
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* How It Works */}
      {steps.length > 0 && (
        <section className="bg-[#F9F9F9] py-24 px-6 lg:px-[120px]">
          <div className="page-width mx-auto flex flex-col gap-[60px]">
            <motion.div
              className="flex flex-col gap-1"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <div className="flex items-center gap-2">
                <span className="w-8 h-px bg-[#6F6F6F]" />
                <span className="text-xs text-[#6F6F6F] font-poppins uppercase tracking-wide">
                  {t("productDetail.howItWorks.eyebrow")}
                </span>
              </div>
              <h2 className="text-[48px] text-[#11181F] font-poppins">
                {t("productDetail.howItWorks.heading")}
              </h2>
            </motion.div>

            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {steps.map((step, idx) => (
                <motion.div key={step.id || idx} variants={staggerItem} className="flex flex-col gap-6">
                  {step.image ? (
                    <div className="relative w-full aspect-[282/270] rounded-2xl overflow-hidden">
                      <Image
                        loading="lazy"
                        src={step.image}
                        alt={step.title || `Step ${idx + 1}`}
                        fill
                        sizes="(max-width: 1024px) 50vw, 282px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full aspect-[282/270] rounded-2xl bg-white border border-gray-100 flex items-center justify-center">
                      <span className="text-[32px] text-[#035CAB] font-(family-name:--font-fraunces)">
                        {step.step || idx + 1}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <span className="text-[32px] text-[#035CAB] font-(family-name:--font-fraunces)">
                      {step.step || idx + 1}-
                    </span>
                    {step.title && (
                      <p className="text-xl text-[#11181F] font-poppins font-medium">
                        {step.title}
                      </p>
                    )}
                    <p className="text-xl text-[#6F6F6F] font-poppins leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="bg-[#F7F7F5] py-12">
          <div className="page-width mx-auto px-4 flex flex-col gap-8">
            <motion.h2
              className="text-3xl font-bold text-[#0067B1] text-center"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {t("product.about")} {product.name}
            </motion.h2>
            <motion.div
              className="max-w-4xl mx-auto w-full flex flex-col gap-3"
              variants={staggerContainer(0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {faqs.map((faq, idx) => {
                const isActive = openFaqIndex === idx;
                return (
                  <motion.div key={idx} variants={staggerItem} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <button
                      onClick={() => setOpenFaqIndex(isActive ? null : idx)}
                      className="flex items-center justify-between w-full p-5 font-semibold text-gray-800 hover:bg-gray-50 transition-colors text-start gap-4 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <Plus
                        size={18}
                        className={`text-gray-500 transition-transform shrink-0 ${isActive ? "rotate-45" : ""}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="p-5 border-t border-gray-100 bg-gray-50 text-gray-600 leading-relaxed text-sm">
                            <div
                              className="prose prose-sm max-w-none [&_li]:ms-6 [&_ul]:list-disc [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:mb-3 [&_strong]:font-bold"
                              dangerouslySetInnerHTML={{ __html: sanitizeAnswer(faq.answer) }}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-14 page-width mx-auto px-4">
          <motion.h2
            className="text-start text-[#0067B1] text-3xl font-bold mb-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {t("product.related.title")}{" "}
            <span>{product.brand?.name}</span>
          </motion.h2>

          <motion.div
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {relatedProducts.map((p) => (
              <motion.div
                key={p.slug || p.id}
                variants={staggerItem}
                className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col h-full border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="p-6 flex items-center justify-center h-[200px]">
                  <Link href={`/${lang}/product/${p.slug}`}>
                    <img
                      loading="lazy"
                      src={p.thumbnail}
                      alt={p.name}
                      className="max-h-[160px] object-contain mx-auto hover:scale-105 transition-transform duration-200"
                    />
                  </Link>
                </div>
                <div className="p-5 text-center mt-auto">
                  <Link href={`/${lang}/product/${p.slug}`} className="block mb-4">
                    <h3 className="font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2">
                      {p.name}
                    </h3>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="flex md:hidden overflow-x-auto gap-6 pb-6 snap-x scrollbar-none">
            {relatedProducts.map((p) => (
              <div
                key={p.slug || p.id}
                className="min-w-[280px] max-w-[280px] bg-white rounded-xl shadow-md overflow-hidden flex flex-col border border-gray-100 snap-center"
              >
                <div className="p-6 flex items-center justify-center h-[180px]">
                  <Link href={`/${lang}/product/${p.slug}`}>
                    <img
                      loading="lazy"
                      src={p.thumbnail}
                      alt={p.name}
                      className="max-h-[140px] object-contain mx-auto"
                    />
                  </Link>
                </div>
                <div className="p-4 text-center">
                  <Link href={`/${lang}/product/${p.slug}`} className="block">
                    <h3 className="font-bold text-gray-900 line-clamp-2">
                      {p.name}
                    </h3>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Customer Reviews */}
      <section className="py-24 px-6 lg:px-[120px]">
        <div className="page-width mx-auto flex flex-col gap-8">
          <motion.h2
            className="text-[48px] text-[#11181F] font-poppins"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {t("productDetail.reviews.heading")}
          </motion.h2>

          <div className="flex flex-col gap-4">
            {reviewsTotal > 0 && (
              <>
                <motion.div
                  className="flex items-center justify-center gap-2"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                >
                  <StarRow size={16} filled={Math.round(reviewsAverage)} />
                  <span className="text-lg text-[#11181F] font-poppins">
                    {reviewsAverage.toFixed(2)} / 5
                  </span>
                </motion.div>

                <div className="flex flex-col gap-3 max-w-3xl mx-auto w-full">
                  {reviewsBreakdown.map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <div className="flex items-center gap-0.5 w-[110px] shrink-0">
                        <StarRow size={12} filled={row.stars} />
                      </div>
                      <div className="flex-1 h-2 rounded-full bg-[#D9D9D9] overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-[#E4242C]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${row.percent}%` }}
                          viewport={viewportOnce}
                          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                        />
                      </div>
                      <span className="text-lg text-[#11181F] font-poppins w-4 text-end shrink-0">
                        {row.count}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="mx-auto mt-4 bg-white border border-[#11181F] text-[#11181F] rounded-full px-9 py-3 font-poppins hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {t("productDetail.reviews.writeReview")}
            </button>
          </div>
        </div>
      </section>

      <WriteReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        productId={product.id}
      />

      {/* Video Player Dialog */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setActiveVideo(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 end-6 text-white cursor-pointer"
              aria-label="Close video"
            >
              <X size={28} />
            </button>
            <motion.video
              src={activeVideo}
              controls
              autoPlay
              className="max-w-full max-h-[85vh] rounded-xl"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Available Countries Dialog */}
      <Dialog
        visible={showCountriesDialog}
        onHide={() => setShowCountriesDialog(false)}
        style={{ width: "95vw", maxWidth: "600px" }}
        header={t("product.availableIn")}
        modal={true}
        dismissableMask={true}
        className="rounded-3xl overflow-hidden shadow-2xl text-start"
        pt={{
          header: { className: "px-6 py-5 flex items-center justify-between" },
          closeButton: { className: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors focus:ring-2 focus:ring-gray-200 outline-none" },
          title: { className: "font-extrabold text-lg text-gray-800" },
          content: { className: "px-6 pb-6 pt-2" }
        }}
      >
        <div>
          <h3 className="text-xl font-black mb-5 text-gray-900 border-b border-gray-100 pb-3">{selectedProductName}</h3>
          <>
            <p className="mb-4 text-gray-600">{t("product.availability.message")}</p>
            <div className="grid grid-cols-1 gap-4">
              {selectedProductCountries.map((country, idx) => {
                const buyLink = country.pivot?.where_to_buy_link;
                const availPharmacies = country.pivot?.available_in_pharmacies === 1;
                const links = parseAndDeduplicateLinks(buyLink);
                const hasOptions = links.length > 0 || availPharmacies;

                return (
                  <div
                    key={country.id || idx}
                    className={`p-4 border rounded-xl flex items-center justify-between transition-all ${!hasOptions ? "opacity-60 bg-gray-50" : ""}`}
                  >
                    <div>
                      <span className="font-semibold text-gray-900">{country.name_en}</span>
                      {country.name_ar && (
                        <p className="text-sm text-gray-500 font-light mt-0.5">{country.name_ar}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {!hasOptions && (
                        <span className="px-3.5 py-1.5 bg-gray-200 text-gray-500 rounded-full text-xs font-semibold">
                          {t("product.notAvailable")}
                        </span>
                      )}
                      {links.length > 0 && (
                        <button
                          onClick={() => {
                            if (links.length === 1) {
                              window.open(links[0], "_blank");
                            } else {
                              setBuyLinks(links);
                              setSelectedBuyCountry(country.name_en);
                              setShowBuyLinksDialog(true);
                            }
                          }}
                          className="px-3.5 py-1.5 bg-[#0067B1] text-white rounded-full text-xs font-semibold shadow-sm hover:bg-[#00348D] transition-all cursor-pointer"
                        >
                          {t("product.buyNow")}
                        </button>
                      )}
                      {availPharmacies && (
                        <span className="px-3.5 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                          {t("product.availableInPharmacies")}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        </div>
      </Dialog>

      {/* Buy Links Dialog - Multiple Retailers */}
      <Dialog
        visible={showBuyLinksDialog}
        onHide={() => setShowBuyLinksDialog(false)}
        style={{ width: "95vw", maxWidth: "600px" }}
        header={t("product.buyNow")}
        modal={true}
        dismissableMask={true}
        className="rounded-3xl overflow-hidden shadow-2xl text-start"
        pt={{
          header: { className: "px-6 py-5 flex items-center justify-between" },
          closeButton: { className: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors focus:ring-2 focus:ring-gray-200 outline-none" },
          title: { className: "font-extrabold text-lg text-gray-800" },
          content: { className: "px-6 pb-6 pt-2" }
        }}
      >
        <div>
          <h3 className="text-lg font-black mb-2 text-gray-900">{selectedProductName}</h3>
          <p className="text-sm text-gray-600 mb-5 pb-3 border-b border-gray-100">
            {selectedBuyCountry} • {buyLinks.length} {buyLinks.length === 1 ? 'retailer' : 'retailers'}
          </p>

          <div className="flex flex-col gap-3">
            {buyLinks.map((link, idx) => {
              const retailerName = getRetailerName(link);
              return (
                <button
                  key={idx}
                  onClick={() => {
                    window.open(link, "_blank");
                    setShowBuyLinksDialog(false);
                  }}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-[#0067B1] hover:bg-blue-50 transition-all flex items-center justify-between group"
                >
                  <div className="text-start">
                    <h4 className="font-bold text-gray-900 text-sm group-hover:text-[#0067B1] transition-colors">
                      {retailerName}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">{new URL(link).hostname}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#0067B1] transition-colors" />
                </button>
              );
            })}
          </div>

          <p className="text-xs text-gray-500 mt-5 pt-4 border-t border-gray-100">
            Click any retailer to visit their website in a new tab
          </p>
        </div>
      </Dialog>
    </main>
  );
}
