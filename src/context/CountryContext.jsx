"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { COUNTRIES_DATA } from "../utils/countriesData";

const CountryContext = createContext(null);

const DEFAULT_KEY = "saudi";

// Countries where Mentholatum products are sold that have no distributor entry
// in COUNTRIES_DATA (that list also feeds the contact page and footer).
const EXTRA = [{ key: "mauritius", name: "Mauritius", distributors: [] }];
export const findCountry = (key) => COUNTRIES_DATA.find((c) => c.key === key) || EXTRA.find((c) => c.key === key);
const STORAGE_KEY = "muk_selected_country";

export function CountryProvider({ children }) {
  const [selectedCountry, setSelectedCountry] = useState(
    () => COUNTRIES_DATA.find((c) => c.key === DEFAULT_KEY)
  );

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const found = findCountry(stored);
        if (found) setSelectedCountry(found);
      }
    } catch {}
  }, []);

  // Any country the visitor picks (header, footer, Where to Buy, the country
  // pop-up) counts as their choice: the first-visit pop-up won't ask again and
  // "Shop Now" opens that country's retailers directly. The pop-up passes
  // confirm: false when "Remember my choice" is unticked.
  function changeCountry(country, { confirm = true } = {}) {
    setSelectedCountry(country);
    try {
      localStorage.setItem(STORAGE_KEY, country.key);
      if (confirm) localStorage.setItem("rd_country_confirmed", "1");
    } catch {}
  }

  return (
    <CountryContext.Provider value={{ selectedCountry, changeCountry }}>
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const ctx = useContext(CountryContext);
  if (!ctx) throw new Error("useCountry must be used inside CountryProvider");
  return ctx;
}
