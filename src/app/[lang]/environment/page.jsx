import { SustainPage } from "@/components/redesign/pages/Pages";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: lang === "ar" ? "الاستدامة | منثولاتوم" : "Sustainability | Mentholatum Arabia" };
}

export default function Page() {
  return <SustainPage />;
}
