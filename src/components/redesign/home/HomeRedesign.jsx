"use client";
import React from "react";
import Hero from "./Hero";
import { TrustBar, ScienceHeritage } from "./TrustAndScience";
import { WhatsNew, ShopByNeed, WhichOne, BestSellers } from "./Catalog";
import HelpMeChoose from "./HelpMeChoose";
import { DiscoverBrands, FamilyFilm, Reviews, Articles, FinalCta } from "./Story";
import GlobalPresence from "./GlobalPresence";

export default function HomeRedesign({ data }) {
  return (
    <div>
      <Hero />
      <TrustBar />
      <ScienceHeritage />
      <WhatsNew products={data?.trusted_products} curated={data?.whats_new} />
      <ShopByNeed categories={data?.categories} />
      <WhichOne />
      <HelpMeChoose products={data?.trusted_products} />
      <DiscoverBrands />
      <BestSellers products={data?.trusted_products} />
      <FamilyFilm />
      <Reviews reviews={data?.reviews} />
      <Articles blogs={data?.blogs} />
      <GlobalPresence />
      <FinalCta />
    </div>
  );
}
