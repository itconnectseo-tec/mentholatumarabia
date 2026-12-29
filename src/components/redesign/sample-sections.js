// Standard content per brand for the redesigned product sections. On the live
// site it fills features, benefits, how_it_works and suitable_areas while the
// dashboard field is empty (see withDefaultSections in data.js); dashboard
// entries always win. The offline preview (RD_FIXTURE) also uses the sample
// videos, reviews and FAQs, which are never shown on the live site.
const P = "/redesign/product";

const T = {
  heat: {
    en: {
      features: ["Deep Warming Relief", "Easy To Apply", "Fast-Acting", "Targeted Relief", "Non-Greasy", "Muscle & Joint Care"],
      benefits: [
        ["Penetrating Warmth", "Soothing heat works into tired, stiff muscles."],
        ["Fast Relief", "Starts to ease aches within minutes of applying."],
        ["Before Or After Activity", "Warms up muscles before exercise and relaxes them after."],
        ["Everyday Comfort", "Light, fast-absorbing and easy to use at home or on the go."],
      ],
      steps: ["Apply a thin layer to the painful area.", "Massage gently until absorbed.", "Feel the warmth build within minutes.", "Wash your hands after use."],
      note: "Provides targeted warming relief for these commonly affected areas.",
      faqs: ["When should I use it?", "How often can I apply it?", "Can I use it before exercise?", "Is it suitable for children?"],
    },
    ar: {
      features: ["تدفئة عميقة", "سهل الاستخدام", "مفعول سريع", "راحة موجّهة", "غير دهني", "للعضلات والمفاصل"],
      benefits: [
        ["دفء يتغلغل", "حرارة مهدّئة تصل إلى العضلات المتعبة والمتيبّسة."],
        ["راحة سريعة", "يبدأ في تخفيف الألم خلال دقائق من استخدامه."],
        ["قبل النشاط أو بعده", "يدفّئ العضلات قبل التمرين ويريحها بعده."],
        ["راحة كل يوم", "خفيف وسريع الامتصاص وسهل الاستخدام في البيت أو خارجه."],
      ],
      steps: ["ضع طبقة رقيقة على مكان الألم.", "دلّك بلطف حتى يمتص.", "اشعر بالدفء خلال دقائق.", "اغسل يديك بعد الاستخدام."],
      note: "يمنح دفئًا موجّهًا لهذه المناطق الأكثر تأثرًا.",
      faqs: ["متى أستخدمه؟", "كم مرة يمكنني استخدامه؟", "هل يمكن استخدامه قبل التمرين؟", "هل هو مناسب للأطفال؟"],
    },
    icons: ["f-target", "f-bandage", "f-clock", "f-target", "f-pill", "f-bone"],
  },
  freeze: {
    en: {
      features: ["Fast Cooling Relief", "Easy To Apply", "Long-Lasting", "Targeted Relief", "Drug-Free", "Muscle & Joint Care"],
      benefits: [
        ["Long-Lasting Cooling", "A refreshing cooling sensation that keeps working."],
        ["Ice-Like Relief", "Cooling comfort without the hassle of ice packs."],
        ["Made For Movement", "Ideal after sport, training and recovery moments."],
        ["Drug-Free Comfort", "Cooling relief that you can reach for any time."],
      ],
      steps: ["Apply to clean, dry skin.", "The cooling sensation begins within minutes.", "Enjoy continuous cooling comfort.", "Reapply when you need it."],
      note: "Provides targeted cooling comfort for these commonly affected areas.",
      faqs: ["How long does the cooling last?", "Can it be used with medication?", "Can it be used after exercise?", "How often can I use it?"],
    },
    ar: {
      features: ["تبريد سريع", "سهل الاستخدام", "يدوم طويلًا", "راحة موجّهة", "خالٍ من الأدوية", "للعضلات والمفاصل"],
      benefits: [
        ["تبريد يدوم", "إحساس منعش بالبرودة يستمر في العمل."],
        ["راحة مثل الثلج", "برودة مريحة بدون عناء أكياس الثلج."],
        ["مصمم للحركة", "مثالي بعد الرياضة والتمرين وفترات التعافي."],
        ["راحة بدون أدوية", "تبريد يمكنك الاعتماد عليه في أي وقت."],
      ],
      steps: ["ضعه على بشرة نظيفة وجافة.", "يبدأ الإحساس بالبرودة خلال دقائق.", "استمتع ببرودة مريحة ومستمرة.", "أعد الاستخدام عند الحاجة."],
      note: "يمنح برودة موجّهة لهذه المناطق الأكثر تأثرًا.",
      faqs: ["كم يدوم التبريد؟", "هل يمكن استخدامه مع الأدوية؟", "هل يمكن استخدامه بعد التمرين؟", "كم مرة يمكنني استخدامه؟"],
    },
    icons: ["f-snow", "f-bandage", "f-clock", "f-target", "f-pill", "f-bone"],
  },
  relief: {
    en: {
      features: ["Dual-Action Relief", "Easy To Apply", "Long-Lasting", "Targeted Relief", "Non-Greasy", "Joint & Muscle Care"],
      benefits: [
        ["Dual Action", "Eases pain and helps calm inflammation where it hurts."],
        ["Targets The Spot", "Works directly on localised joint and muscle pain."],
        ["Keeps You Moving", "Helps you get back to everyday movement with comfort."],
        ["Light Texture", "Absorbs quickly with no greasy feel."],
      ],
      steps: ["Apply to the painful area.", "Massage gently until absorbed.", "Relief starts to build.", "Wash your hands after use."],
      note: "Provides targeted relief for these commonly affected areas.",
      faqs: ["How does dual action work?", "How often can I use it?", "Can I use it with other medicines?", "Who should not use it?"],
    },
    ar: {
      features: ["مفعول مزدوج", "سهل الاستخدام", "يدوم طويلًا", "راحة موجّهة", "غير دهني", "للمفاصل والعضلات"],
      benefits: [
        ["مفعول مزدوج", "يخفف الألم ويساعد على تهدئة الالتهاب في مكانه."],
        ["يستهدف مكان الألم", "يعمل مباشرة على آلام المفاصل والعضلات الموضعية."],
        ["يبقيك في حركة", "يساعدك على العودة لحركتك اليومية براحة."],
        ["قوام خفيف", "يمتص بسرعة بدون ملمس دهني."],
      ],
      steps: ["ضعه على مكان الألم.", "دلّك بلطف حتى يمتص.", "تبدأ الراحة تدريجيًا.", "اغسل يديك بعد الاستخدام."],
      note: "يمنح راحة موجّهة لهذه المناطق الأكثر تأثرًا.",
      faqs: ["كيف يعمل المفعول المزدوج؟", "كم مرة يمكنني استخدامه؟", "هل يمكن استخدامه مع أدوية أخرى؟", "من لا يجب أن يستخدمه؟"],
    },
    icons: ["f-target", "f-bandage", "f-clock", "f-target", "f-pill", "f-bone"],
  },
  hada: {
    en: {
      features: ["Deep Hydration", "Hyaluronic Acid", "All-Day Moisture", "Gentle Formula", "Fragrance-Free", "Daily Skincare"],
      benefits: [
        ["Deep Hydration", "Hyaluronic acid draws moisture deep into the skin."],
        ["Plump & Smooth", "Leaves skin soft, supple and visibly smoother."],
        ["Gentle Every Day", "A simple formula suitable for daily use."],
        ["Lightweight Feel", "Absorbs quickly without feeling heavy."],
      ],
      steps: ["Cleanse your face and pat dry.", "Apply a small amount to your face and neck.", "Gently press into the skin until absorbed.", "Use morning and night."],
      note: "",
      faqs: ["What skin types is it for?", "Can I use it every day?", "Where does it go in my routine?", "Can I use it with other products?"],
    },
    ar: {
      features: ["ترطيب عميق", "حمض الهيالورونيك", "ترطيب طوال اليوم", "تركيبة لطيفة", "بدون عطور", "عناية يومية"],
      benefits: [
        ["ترطيب عميق", "حمض الهيالورونيك يجذب الرطوبة إلى عمق البشرة."],
        ["بشرة ممتلئة وناعمة", "يترك البشرة ناعمة ومرنة وأكثر نعومة بشكل واضح."],
        ["لطيف كل يوم", "تركيبة بسيطة مناسبة للاستخدام اليومي."],
        ["ملمس خفيف", "يمتص بسرعة بدون إحساس بالثقل."],
      ],
      steps: ["نظّف وجهك وجففه بلطف.", "ضع كمية صغيرة على الوجه والرقبة.", "اضغط برفق على البشرة حتى يمتص.", "استخدمه صباحًا ومساءً."],
      note: "",
      faqs: ["لأي نوع بشرة يناسب؟", "هل يمكن استخدامه يوميًا؟", "متى أستخدمه في روتيني؟", "هل يمكن استخدامه مع منتجات أخرى؟"],
    },
    icons: ["f-target", "f-pill", "f-clock", "f-bandage", "f-pill", "f-target"],
  },
  rohto: {
    en: {
      features: ["Fast Relief", "Easy To Use", "Refreshing Feel", "Soothes Dry Eyes", "Contact Lens Users", "Daily Eye Care"],
      benefits: [
        ["Instant Refresh", "Brings quick comfort to tired, dry eyes."],
        ["Screen-Time Comfort", "Made for long days in front of screens."],
        ["Gentle Drops", "Easy to use whenever your eyes need it."],
        ["Pocket-Sized", "Take it with you wherever you go."],
      ],
      steps: ["Wash your hands.", "Tilt your head back and look up.", "Apply 1–2 drops in each eye.", "Blink gently to spread the drops."],
      note: "",
      faqs: ["How often can I use the drops?", "Can I use them with contact lenses?", "Which Rohto drop is right for me?", "How should I store them?"],
    },
    ar: {
      features: ["راحة سريعة", "سهل الاستخدام", "إحساس منعش", "يهدّئ جفاف العين", "لمستخدمي العدسات", "عناية يومية بالعين"],
      benefits: [
        ["انتعاش فوري", "يمنح راحة سريعة للعيون المتعبة والجافة."],
        ["راحة أمام الشاشات", "مصمم للأيام الطويلة أمام الشاشات."],
        ["قطرات لطيفة", "سهلة الاستخدام كلما احتاجت عيناك."],
        ["حجم الجيب", "خذها معك أينما ذهبت."],
      ],
      steps: ["اغسل يديك.", "أمِل رأسك للخلف وانظر لأعلى.", "ضع قطرة أو قطرتين في كل عين.", "ارمش بلطف لتوزيع القطرات."],
      note: "",
      faqs: ["كم مرة يمكنني استخدام القطرات؟", "هل يمكن استخدامها مع العدسات؟", "أي قطرة روهتو تناسبني؟", "كيف أحفظها؟"],
    },
    icons: ["f-clock", "f-bandage", "f-snow", "f-target", "f-pill", "f-target"],
  },
};

const KEY_BY_BRAND = { 23: "heat", 24: "freeze", 25: "relief", 26: "hada", 27: "rohto" };
const W_ICONS = ["w-alarm", "w-snow", "w-bandage", "w-shield"];
const AREA = { en: ["Back", "Neck & Shoulders", "Legs", "Feet"], ar: ["الظهر", "الرقبة والكتفين", "الساقين", "القدمين"] };
const PENDING = { en: "<p>The answer is added from the dashboard.</p>", ar: "<p>تتم إضافة الإجابة من لوحة التحكم.</p>" };
// Reviews as shown in the Figma product page.
const REVIEW = {
  en: { comment: "“Rohto Dry Aid changed my daily comfort at the screen.”", job: "Hada Labo regular", name: "Hana K." },
  ar: { comment: "“قطرة روهتو دراي إيد غيّرت راحتي اليومية أمام الشاشة.”", job: "تستخدم هادا لابو باستمرار", name: "هناء ك." },
};

// The Figma product page is Deep Freeze Cold Patch: its exact content.
const FIGMA_PATCH = {
  en: {
    name: "Fast Cooling Relief",
    short: "Innovative cooling patch that delivers fast, targeted comfort for tired muscles and joints....",
    features: ["Fast Cooling Relief", "Easy To Apply", "Up to 3H Comfort", "Targeted Relief", "Drug-Free", "Muscle & Joint Care"],
    benefits: [
      ["Long-Lasting Cooling", "Provides a refreshing cooling sensation that lasts for up to 3 hours."],
      ["Ice-Like Relief", "Delivers convenient cooling comfort without the hassle of ice packs."],
      ["Comfortable Fit", "Flexible adhesive design stays securely where you need it most."],
      ["Drug-Free Solution", "A simple, non-medicated option for everyday comfort and recovery."],
    ],
    steps: ["Apply the patch to clean, dry skin.", "The cooling sensation begins within minutes.", "Enjoy continuous comfort for up to 3 hours.", "Remove the patch after use."],
    faqs: ["How long does the patch last?", "Can it be used with medication?", "Can it be used after exercise?", "Can the patch be reused?"],
  },
  ar: {
    name: "تبريد سريع ومريح",
    short: "لصقة تبريد مبتكرة تمنح راحة سريعة وموجّهة للعضلات والمفاصل المتعبة....",
    features: ["تبريد سريع", "سهلة الاستخدام", "راحة حتى 3 ساعات", "راحة موجّهة", "خالية من الأدوية", "للعضلات والمفاصل"],
    benefits: [
      ["تبريد يدوم", "إحساس منعش بالبرودة يستمر حتى 3 ساعات."],
      ["راحة مثل الثلج", "برودة مريحة بدون عناء أكياس الثلج."],
      ["ثبات مريح", "تصميم لاصق مرن يبقى في مكانه حيث تحتاجه."],
      ["حل بدون أدوية", "خيار بسيط بدون أدوية للراحة والتعافي كل يوم."],
    ],
    steps: ["ضع اللصقة على بشرة نظيفة وجافة.", "يبدأ الإحساس بالبرودة خلال دقائق.", "استمتع براحة مستمرة حتى 3 ساعات.", "انزع اللصقة بعد الاستخدام."],
    faqs: ["كم تدوم اللصقة؟", "هل يمكن استخدامها مع الأدوية؟", "هل يمكن استخدامها بعد التمرين؟", "هل يمكن إعادة استخدام اللصقة؟"],
  },
};

export function sampleSections(card, lang, { live = false } = {}) {
  const key = KEY_BY_BRAND[card.brand_id] || "heat";
  const b = T[key];
  const c = { ...b[lang === "ar" ? "ar" : "en"] };
  const l = lang === "ar" ? "ar" : "en";
  const muscle = ["heat", "freeze", "relief"].includes(key);
  const patch = /patch|belt/.test(card.slug);
  const fig = card.slug === "deep-freeze-cold-patch" ? FIGMA_PATCH[l] : null;
  if (fig && live) Object.assign(c, { features: fig.features, benefits: fig.benefits, steps: fig.steps });
  if (fig && !live) Object.assign(c, { features: fig.features, benefits: fig.benefits, steps: fig.steps, faqs: fig.faqs });
  return {
    ...(fig && !live ? { name: fig.name, short_description: fig.short, images: [1, 2, 2, 1, 2].map((n) => `${P}/slide${n}.webp`) } : {}),
    features: c.features.map((title, i) => ({ title, icon: `${P}/${b.icons[i]}.svg` })),
    videos: [1, 2, 1, 2, 1].map((n) => ({ thumbnail: `${P}/vid${n}.webp` })),
    benefits: { background_image: muscle ? `${P}/love-bg.webp` : `/redesign/photo-${key === "rohto" ? 6 : 7}.webp`, items: c.benefits.map(([title, description], i) => ({ icon: `${P}/${W_ICONS[i]}.svg`, title, description })) },
    how_it_works: c.steps.map((description, i) => ({ step: i + 1, image: patch ? `${P}/step${i + 1}.webp` : card.thumbnail, ...(patch ? {} : { fit: "contain" }), description })),
    suitable_areas: muscle ? AREA[l].map((title, i) => ({ title, image: `${P}/area${i + 1}.webp` })) : [],
    suitable_areas_note: c.note,
    reviews: [1, 2, 3, 4].map((id) => ({ id, rating: id % 2 ? 5 : 4, comment: REVIEW[l].comment, user_name: REVIEW[l].name, user_job_title: REVIEW[l].job })),
    faq_image: `${P}/faq-img.webp`,
    faqs: c.faqs.map((question) => ({ question, answer: PENDING[l] })),
  };
}
