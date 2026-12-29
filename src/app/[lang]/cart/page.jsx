import { CartPage } from "@/components/redesign/cart/Cart";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: lang === "ar" ? "سلة التسوق | منثولاتوم" : "Your cart | Mentholatum Arabia", robots: { index: false } };
}

export default function Cart() {
  return <CartPage />;
}
