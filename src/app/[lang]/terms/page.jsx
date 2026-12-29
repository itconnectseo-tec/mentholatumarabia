import { LegalPage } from "@/components/redesign/pages/Pages";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: lang === "ar" ? "الشروط والأحكام | منثولاتوم" : "Terms and Conditions | Mentholatum Arabia" };
}

export default function Page() {
  return <LegalPage kind="terms" />;
}
