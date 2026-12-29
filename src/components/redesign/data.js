// Server-side data helpers for the redesigned pages.
// Live data comes from api.mentholatumarabia.com. When RD_FIXTURE is set
// (local preview without API access), a small built-in catalog is used.
import { sampleSections } from "./sample-sections";

const API = "https://api.mentholatumarabia.com/api/website";

async function getJson(path, lang, revalidate = 300) {
  if (process.env.RD_FIXTURE === "only") throw new Error("offline preview");
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: "application/json", "Accept-Language": lang },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${path}`);
  return res.json();
}

async function fixture() {
  return (await import("./catalog-fixture.json")).default;
}

const pickCard = ({ id, brand_id, name, slug, thumbnail }) => ({ id, brand_id, name, slug, thumbnail });

export async function getShopProducts(lang) {
  try {
    const d = await getJson("/shop", lang);
    return (d.products || []).map(pickCard);
  } catch (e) {
    if (process.env.RD_FIXTURE) return (await fixture()).products;
    console.error("Shop fetch failed:", e?.message);
    return [];
  }
}

// The redesigned product page has sections the old site did not show
// (features, why you'll love it, suitable areas, how it works). Until a field
// is filled in the dashboard, the page shows the brand's standard content for
// it, so every product page is complete from day one. Anything entered in the
// dashboard replaces it. Videos and reviews only ever show real entries.
const isEmpty = (v) => v == null || v === "" || (Array.isArray(v) && !v.length) || (typeof v === "object" && !Array.isArray(v) && !(v.items || []).length);
export function withDefaultSections(product, slug, lang) {
  const card = { slug, brand_id: product.brand_id ?? product.brand?.id, thumbnail: product.thumbnail || product.main_image };
  const base = sampleSections(card, lang, { live: true });
  const out = { ...product, slug: product.slug || slug }; // the API leaves slug out; Shop Now links use it
  for (const k of ["features", "benefits", "how_it_works", "suitable_areas"]) if (isEmpty(out[k])) out[k] = base[k];
  if (isEmpty(out.suitable_areas_note)) out.suitable_areas_note = base.suitable_areas_note;
  if (isEmpty(out.faq_image)) out.faq_image = base.faq_image;
  return out;
}

export async function getProductData(slug, lang) {
  try {
    const d = await getJson(`/products/${slug}`, lang, 60);
    if (!d?.product) throw new Error("no product");
    return {
      product: withDefaultSections(d.product, slug, lang),
      faqs: d.faqs || [],
      relatedProducts: (d.relatedProducts || []).map(pickCard),
    };
  } catch (e) {
    if (!process.env.RD_FIXTURE) {
      console.error("Product fetch failed:", e?.message);
      return null;
    }
    const fx = await fixture();
    const card = fx.products.find((p) => p.slug === slug);
    if (!card) return null;
    const related = fx.products.filter((p) => p.brand_id === card.brand_id && p.slug !== slug);
    const detail = fx.detail[slug];
    if (detail) return { ...detail, relatedProducts: related };
    const { faqs, ...sample } = sampleSections(card, lang);
    return {
      product: { ...card, ...sample, brand: { id: card.brand_id }, images: sample.images || [card.thumbnail] },
      faqs,
      relatedProducts: related,
    };
  }
}

export async function getFixtureSlugs() {
  return (await fixture()).products.map((p) => p.slug);
}

/* ---------- Categories ("Find your solution" cards) ---------- */
// Offline preview: the categories the home page shows, filled by brand.
const FX_CATEGORIES = {
  2: { brands: [23, 24, 25], image: "/redesign/media-3.webp", en: ["Muscle & Joint Pain", "Everyday stiffness, back and shoulder tension, and post-workout aches."], ar: ["آلام العضلات والمفاصل", "تيبّس يومي، شدّ في الظهر والكتفين، وآلام ما بعد التمرين."] },
  1: { brands: [26], image: "/redesign/media-5.webp", en: ["Skincare", "Hydration-first Japanese skincare for every skin type."], ar: ["العناية بالبشرة", "عناية يابانية بالبشرة تبدأ بالترطيب لكل أنواع البشرة."] },
  4: { brands: [27], image: "/redesign/media-4.webp", en: ["Eye Care", "Tired, dry or irritated eyes after long days at the screen."], ar: ["العناية بالعين", "عيون متعبة أو جافة أو متهيجة بعد أيام طويلة أمام الشاشة."] },
  3: { brands: [24, 23], image: "/redesign/product/love-bg.webp", en: ["Sports Recovery", "Warm up before training and cool down after."], ar: ["التعافي الرياضي", "دفّئ عضلاتك قبل التمرين وبرّدها بعده."] },
};

export async function getCategoryData(id, lang) {
  try {
    const d = await getJson(`/categories/${id}`, lang, 120);
    const c = d?.category;
    if (!c) throw new Error("no category");
    return {
      id: c.id,
      name: c.banner_title || c.name,
      desc: c.banner_desc || c.description || "",
      image: c.banner_image || c.image,
      products: (c.products || []).map(pickCard),
    };
  } catch (e) {
    if (!process.env.RD_FIXTURE) {
      console.error("Category fetch failed:", e?.message);
      return null;
    }
    const f = FX_CATEGORIES[id];
    if (!f) return null;
    const [name, desc] = f[lang === "ar" ? "ar" : "en"];
    const products = (await fixture()).products.filter((p) => f.brands.includes(Number(p.brand_id)));
    return { id: Number(id), name, desc, image: f.image, products };
  }
}

export const fixtureCategoryIds = () => Object.keys(FX_CATEGORIES);

/* ---------- Blog ---------- */
const FX_BLOGS = [
  { slug: "advanced-muscle-pain-treatment-fast-relief-by-mentholatum", thumbnail: "/redesign/article-1.webp", en: "Advanced Muscle Pain Treatment | Fast Relief by Mentholatum", ar: "علاج متقدم لآلام العضلات | راحة سريعة من منثولاتوم" },
  { slug: "joint-pain-therapy-science-backed-relief-by-mentholatum", thumbnail: "/redesign/article-2.webp", en: "Joint Pain Therapy | Science-Backed Relief by Mentholatum", ar: "علاج آلام المفاصل | راحة مدعومة بالعلم من منثولاتوم" },
  { slug: "sports-injury-treatment-safe-ways-to-heal-and-recover-fast", thumbnail: "/redesign/article-3.webp", en: "Sports Injury Treatment: Safe Ways to Heal and Recover Fast", ar: "علاج الإصابات الرياضية: طرق آمنة للتعافي بسرعة" },
  { slug: "how-to-care-for-dry-eyes-at-the-screen", thumbnail: "/redesign/media-4.webp", en: "How to Care for Dry Eyes at the Screen", ar: "كيف تعتني بعينيك الجافة أمام الشاشة" },
  { slug: "hydration-first-skincare-routine", thumbnail: "/redesign/media-5.webp", en: "A Hydration-First Skincare Routine", ar: "روتين عناية بالبشرة يبدأ بالترطيب" },
  { slug: "warm-up-and-cool-down-the-right-way", thumbnail: "/redesign/product/love-bg.webp", en: "Warm Up and Cool Down the Right Way", ar: "الإحماء والتبريد بالطريقة الصحيحة" },
];
const FX_EXCERPT = {
  en: "Sample article for the preview. The full article text, images and date come from the blog section of the dashboard.",
  ar: "مقال تجريبي للمعاينة. يأتي نص المقال الكامل والصور والتاريخ من قسم المدونة في لوحة التحكم.",
};
const fxBlog = (b, lang) => ({ slug: b.slug, title: b[lang === "ar" ? "ar" : "en"], thumbnail: b.thumbnail, image: b.thumbnail, excerpt: FX_EXCERPT[lang === "ar" ? "ar" : "en"], created_at: null });

export async function getBlogs(lang) {
  try {
    const d = await getJson(`/blogs?page=1&limit=60`, lang, 300);
    const list = d?.blogs?.data;
    if (!list) throw new Error("no blogs");
    return list.map(({ slug, title, thumbnail, excerpt, created_at, image }) => ({ slug, title, thumbnail, excerpt, created_at, image }));
  } catch (e) {
    if (!process.env.RD_FIXTURE) {
      console.error("Blogs fetch failed:", e?.message);
      return [];
    }
    return FX_BLOGS.map((b) => fxBlog(b, lang));
  }
}

export async function getBlog(slug, lang) {
  try {
    const d = await getJson(`/blogs/${slug}`, lang, 120);
    if (!d?.blog) throw new Error("no blog");
    return d.blog;
  } catch (e) {
    if (!process.env.RD_FIXTURE) {
      console.error("Blog fetch failed:", e?.message);
      return null;
    }
    const b = FX_BLOGS.find((x) => x.slug === slug);
    if (!b) return null;
    const body = lang === "ar"
      ? "<p>هذا نص تجريبي يوضح شكل صفحة المقال. يظهر هنا محتوى المقال الكامل من لوحة التحكم، مع العناوين الفرعية والقوائم والصور.</p><h2>عنوان فرعي</h2><p>فقرة توضيحية تبيّن المسافات وحجم الخط في جسم المقال.</p><ul><li>نقطة أولى</li><li>نقطة ثانية</li><li>نقطة ثالثة</li></ul>"
      : "<p>This is sample text that shows how an article page looks. The full article from the dashboard appears here, with its subheadings, lists and images.</p><h2>A subheading</h2><p>A paragraph that shows the spacing and type size of the article body.</p><ul><li>First point</li><li>Second point</li><li>Third point</li></ul>";
    return { ...fxBlog(b, lang), content: body };
  }
}

export const fixtureBlogSlugs = () => FX_BLOGS.map((b) => b.slug);
