"use client";
import 'primereact/resources/themes/lara-light-blue/theme.css';
import React, { useState, useEffect } from "react";
import { Dialog } from "primereact/dialog";
import { useTranslation } from "@/context/LanguageContext";
import { useCountry } from "@/context/CountryContext";

function hasAnyPurchaseOption(product) {
  if (!product || !product.countries) return false;
  return product.countries.some(
    (c) => c.pivot?.where_to_buy_link || c.pivot?.available_in_pharmacies === 1
  );
}

function filterDuplicateCountries(countriesList) {
  const seen = new Set();
  return (countriesList || []).filter((c) => {
    if (seen.has(c.id)) return false;
    seen.add(c.id);
    return true;
  });
}

function parseAndDeduplicateLinks(linkData) {
  if (!linkData) return [];

  let parsedArray = [];

  if (Array.isArray(linkData)) {
    for (const item of linkData) {
      if (typeof item === "string") {
        if (item.startsWith("[") || item.startsWith("{")) {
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
  } else if (typeof linkData === "string") {
    try {
      const parsed = JSON.parse(linkData);
      if (Array.isArray(parsed)) {
        parsedArray = parsed;
      } else if (typeof parsed === "string") {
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
      }
    }
  }

  const cleanUrls = parsedArray
    .filter((item) => typeof item === "string" && item.trim() !== "")
    .map((url) => url.replace(/\\\//g, "/").replace(/\\"/g, ""));

  return [...new Set(cleanUrls)];
}

function getRetailerName(url) {
  try {
    const domain = new URL(url).hostname.replace("www.", "");
    const name = domain.split(".")[0];
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch (e) {
    return "Buy Now";
  }
}

export default function ShopNowButton({ product, className, onOpenChange }) {
  const { t } = useTranslation();
  const { selectedCountry } = useCountry();

  const [geoData] = useState(() => {
    if (typeof window === "undefined") return null;
    const geo = localStorage.getItem("geo");
    if (!geo) return null;
    try {
      return JSON.parse(geo);
    } catch (e) {
      return geo;
    }
  });
  const [showCountriesDialog, setShowCountriesDialog] = useState(false);
  const [selectedProductCountries, setSelectedProductCountries] = useState([]);
  const [selectedProductName, setSelectedProductName] = useState("");
  const [showBuyLinksDialog, setShowBuyLinksDialog] = useState(false);
  const [buyLinks, setBuyLinks] = useState([]);
  const [selectedBuyCountry, setSelectedBuyCountry] = useState("");

  const isOpen = showCountriesDialog || showBuyLinksDialog;

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  const handleWhereToBuy = () => {
    if (!product) return;

    const contextCountryName = selectedCountry?.apiName || selectedCountry?.name;
    const geoCountry = geoData?.country;
    const geoCountryCode = geoData?.countryCode;
    const userCountry = contextCountryName || geoCountry;
    const userCountryCode = contextCountryName ? null : geoCountryCode;

    if (userCountry && product.countries && product.countries.length > 0) {
      const matchingCountry = product.countries.find(
        (c) =>
          c.name_en === userCountry ||
          c.name_ar === userCountry ||
          c.name_en?.includes(userCountry) ||
          (userCountryCode && c.name_en?.includes(userCountryCode))
      );

      if (matchingCountry) {
        const links = parseAndDeduplicateLinks(matchingCountry.pivot?.where_to_buy_link);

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

    const uniqueCountries = filterDuplicateCountries(product?.countries || []);
    setSelectedProductCountries(uniqueCountries);
    setSelectedProductName(product.name);
    setShowCountriesDialog(true);
  };

  const canPurchase = hasAnyPurchaseOption(product);

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleWhereToBuy();
        }}
        disabled={!canPurchase}
        className={
          className ||
          `w-full text-white py-2.5 rounded-full text-sm font-semibold transition-all shadow-md cursor-pointer ${
            canPurchase
              ? "bg-[#0067B1] hover:bg-[#00348D]"
              : "bg-gray-400 cursor-not-allowed opacity-70"
          }`
        }
      >
        {t("product.shopNow")}
      </button>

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
          closeButton: {
            className:
              "w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors focus:ring-2 focus:ring-gray-200 outline-none",
          },
          title: { className: "font-extrabold text-lg text-gray-800" },
          content: { className: "px-6 pb-6 pt-2" },
        }}
      >
        <div>
          <h3 className="text-xl font-black mb-5 text-gray-900 border-b border-gray-100 pb-3">
            {selectedProductName}
          </h3>
          <p className="mb-4 text-gray-600">{t("product.availability.message")}</p>
          <div className="grid grid-cols-1 gap-4">
            {selectedProductCountries.map((country, idx) => {
              const links = parseAndDeduplicateLinks(country.pivot?.where_to_buy_link);
              const availPharmacies = country.pivot?.available_in_pharmacies === 1;
              const hasOptions = links.length > 0 || availPharmacies;

              return (
                <div
                  key={country.id || idx}
                  className={`p-4 border rounded-xl flex items-center justify-between transition-all ${
                    !hasOptions ? "opacity-60 bg-gray-50" : ""
                  }`}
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
          closeButton: {
            className:
              "w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors focus:ring-2 focus:ring-gray-200 outline-none",
          },
          title: { className: "font-extrabold text-lg text-gray-800" },
          content: { className: "px-6 pb-6 pt-2" },
        }}
      >
        <div>
          <h3 className="text-lg font-black mb-2 text-gray-900">{selectedProductName}</h3>
          <p className="text-sm text-gray-600 mb-5 pb-3 border-b border-gray-100">
            {selectedBuyCountry} • {buyLinks.length} {buyLinks.length === 1 ? "retailer" : "retailers"}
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
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-[#0067B1] transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </button>
              );
            })}
          </div>
        </div>
      </Dialog>
    </>
  );
}
