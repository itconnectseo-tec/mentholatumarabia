import WhereToBuy from "@/components/redesign/wtb/WhereToBuy";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === "ar" ? "أماكن البيع | منثولاتوم العربية" : "Where to buy | Mentholatum Arabia",
    description:
      lang === "ar"
        ? "اعثر على الصيدليات والمتاجر الإلكترونية التي تبيع ديب هيت وديب فريز وديب ريليف وروهتو وHada Labo Tokyo في 10 دول."
        : "Find the pharmacies, supermarkets and online stores selling Deep Heat, Deep Freeze, Deep Relief, Rohto and Hada Labo Tokyo in 10 countries.",
    alternates: {
      canonical: `https://www.mentholatumarabia.com/${lang}/where-to-buy/`,
      languages: {
        en: "https://www.mentholatumarabia.com/en/where-to-buy/",
        ar: "https://www.mentholatumarabia.com/ar/where-to-buy/",
      },
    },
  };
}

export default function WhereToBuyPage() {
  return <WhereToBuy />;
}
