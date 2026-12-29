import { LegalPage } from "@/components/redesign/pages/Pages";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: lang === "ar" ? "سياسة الخصوصية | منثولاتوم" : "Privacy Policy | Mentholatum Arabia" };
}

export default function Page() {
  return <LegalPage kind="privacy" />;
}
