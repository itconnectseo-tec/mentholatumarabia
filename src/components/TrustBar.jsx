"use client";
import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";

export default function TrustBar() {
  const { t } = useTranslation();
  const items = t("home.trustBar") || [
    "130+ Years of Expertise",
    "Trusted Worldwide",
    "Clinically Proven Solutions",
    "Fast Acting Relief",
    "Made With Care",
    "Recommended by Pharmacists",
  ];

  return (
    <div className="w-full bg-[#E5EFF6] overflow-hidden py-[23px] marquee-pausable">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((label, i) => (
          <div key={i} className="flex items-center gap-3 px-8 whitespace-nowrap">
            <CheckCircle2 className="w-5 h-5 text-[#11181F] shrink-0" strokeWidth={1.5} />
            <span className="text-base font-medium text-[#11181F]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
