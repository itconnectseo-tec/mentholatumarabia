import FindDrop from "@/components/redesign/rohto/FindDrop";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const ar = lang === "ar";
  return {
    title: ar ? "اعثر على قطرتك | اختبار الرمش من روهتو" : "Find your drop | Rohto blink test",
    description: ar
      ? "اختبار رمش مجاني لمدة 10 ثوانٍ يرشّح لك قطرة روهتو المناسبة: Dry Aid أو Aqua أو Cool."
      : "A free 10-second blink test that matches you with the right Rohto eye drop: Dry Aid, Aqua or Cool.",
    alternates: {
      canonical: `https://www.mentholatumarabia.com/${lang}/rohto-find-your-drop/`,
      languages: {
        en: "https://www.mentholatumarabia.com/en/rohto-find-your-drop/",
        ar: "https://www.mentholatumarabia.com/ar/rohto-find-your-drop/",
      },
    },
  };
}

export default function RohtoFindYourDropPage() {
  return <FindDrop />;
}
