import SiteHeader from "@/components/redesign/SiteHeader";
import SiteFooter from "@/components/redesign/SiteFooter";
import AutoReveal from "@/components/redesign/AutoReveal";
import { LanguageProvider } from "@/context/LanguageContext";
import { CountryProvider } from "@/context/CountryContext";
import { BuyProvider } from "@/components/redesign/buy/BuyFlow";
import { CartProvider } from "@/components/redesign/cart/Cart";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  return (
    <LanguageProvider lang={lang}>
      <CountryProvider>
        <BuyProvider>
          <CartProvider>
          <SiteHeader />
          <main className="min-h-screen overflow-x-clip pt-16 lg:pt-[72px]">
            {children}
          </main>
          <SiteFooter />
          <AutoReveal />
          </CartProvider>
        </BuyProvider>
      </CountryProvider>
    </LanguageProvider>
  );
}
