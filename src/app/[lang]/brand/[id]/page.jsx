import Collection from "@/components/redesign/collection/Collection";
import { getShopProducts } from "@/components/redesign/data";
import { BRAND_BY_ID } from "@/components/redesign/brands";

const BRAND_IDS = ["23", "24", "25", "26", "27"];
const NAMES = { heat: "Deep Heat", freeze: "Deep Freeze", relief: "Deep Relief", rohto: "Rohto", hada: "Hada Labo Tokyo" };

export const dynamicParams = true;
export const revalidate = 300;

export function generateStaticParams() {
  return ["en", "ar"].flatMap((lang) => BRAND_IDS.map((id) => ({ lang, id })));
}

export async function generateMetadata({ params }) {
  const { lang, id } = await params;
  const b = BRAND_BY_ID[String(id)];
  if (!b) return {};
  const name = NAMES[b.key];
  return {
    title: lang === "ar" ? `${name} | منثولاتوم` : `${name} products | Mentholatum Arabia`,
    alternates: {
      canonical: `https://www.mentholatumarabia.com/${lang}/brand/${id}/`,
      languages: {
        en: `https://www.mentholatumarabia.com/en/brand/${id}/`,
        ar: `https://www.mentholatumarabia.com/ar/brand/${id}/`,
      },
    },
  };
}

export default async function BrandPage({ params }) {
  const { lang, id } = await params;
  const b = BRAND_BY_ID[String(id)];
  const products = await getShopProducts(lang);
  return <Collection products={products} brandKey={b?.key || null} />;
}
