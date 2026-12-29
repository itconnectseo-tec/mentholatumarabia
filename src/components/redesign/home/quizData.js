// "Help me choose" guided quiz. Step 1 picks the need, then two questions lead
// to one recommendation. Product IDs are the API product IDs; where a brand has
// no single product to recommend yet, the result points to the brand page.

const T = (en, ar) => ({ en, ar });

export const QUIZ_NEEDS = [
  { key: "heat", icon: "/redesign/quiz-heat.svg", brand: "heat" },
  { key: "freeze", icon: "/redesign/quiz-freeze.svg", brand: "freeze" },
  { key: "dual", icon: "/redesign/quiz-dual.svg", brand: "relief" },
  { key: "eye", icon: "/redesign/quiz-eye.svg", brand: "rohto" },
  { key: "skin", icon: "/redesign/quiz-skin.svg", brand: "hada", raw: true },
];

const WHERE = {
  q: T("Where do you feel it most?", "أين تشعر به أكثر؟"),
  options: [
    { v: "back", t: T("Back & shoulders", "الظهر والكتفين"), s: T("After long days or lifting", "بعد يوم طويل أو حمل أشياء") },
    { v: "neck", t: T("Neck", "الرقبة"), s: T("Desk work and screens", "العمل على المكتب والشاشات") },
    { v: "legs", t: T("Legs & arms", "الساقين والذراعين"), s: T("Walking, sport and training", "المشي والرياضة والتمرين") },
    { v: "joints", t: T("Joints", "المفاصل"), s: T("Knees, wrists and elbows", "الركبتين والرسغين والكوعين") },
  ],
};

export const QUIZ_FLOWS = {
  heat: [
    WHERE,
    {
      q: T("How do you like to apply it?", "كيف تفضّل استخدامه؟"),
      options: [
        { v: "rub", t: T("Massage cream", "كريم للتدليك"), s: T("Rub in and feel the warmth", "دلّك واشعر بالدفء"), product: 59 },
        { v: "strong", t: T("Extra strength cream", "كريم بتركيز أقوى"), s: T("For more stubborn stiffness", "لتيبّس أكثر إزعاجًا"), product: 60 },
        { v: "rollon", t: T("Roll-on", "رول أون"), s: T("No mess on your hands", "بدون ما تتسخ يديك"), product: 61 },
        { v: "patch", t: T("Patch", "لصقة"), s: T("Stick on and carry on", "الصقها وكمّل يومك"), product: 63 },
      ],
    },
  ],
  freeze: [
    WHERE,
    {
      q: T("How do you like to apply it?", "كيف تفضّل استخدامه؟"),
      options: [
        { v: "gel", t: T("Cooling gel", "جل مبرّد"), s: T("Fast cooling after training", "تبريد سريع بعد التمرين"), product: 67 },
        { v: "glide", t: T("Glide-on", "جلايد أون"), s: T("Quick and clean, on the move", "سريع ونظيف وإنت ماشي"), product: 65 },
        { v: "patch", t: T("Cold patch", "لصقة تبريد"), s: T("Long-lasting cool comfort", "إحساس بالبرودة يدوم"), product: 66 },
        { v: "spray", t: T("Spray", "بخاخ"), s: T("Hard-to-reach areas", "للأماكن الصعبة"), product: 67 },
      ],
    },
  ],
  dual: [
    WHERE,
    {
      q: T("What matters most to you?", "ما الأهم بالنسبة لك؟"),
      options: [
        { v: "targeted", t: T("Targeted relief", "راحة موجّهة"), s: T("Right on the spot", "في مكان الألم بالظبط") },
        { v: "cooling", t: T("Cooling comfort", "راحة بالبرودة"), s: T("Soothing for hours", "تهدئة لساعات") },
        { v: "drugfree", t: T("Drug-free option", "خيار بدون أدوية"), s: T("A hydrogel patch", "لصقة هيدروجيل") },
        { v: "unsure", t: T("Not sure yet", "لسه مش متأكد"), s: T("Show me the range", "اعرض لي المنتجات") },
      ],
    },
  ],
  eye: [
    {
      q: T("How do your eyes feel?", "كيف تشعر بعينيك؟"),
      options: [
        { v: "dry", t: T("Dry or gritty", "جافة أو فيها خشونة"), s: T("Especially by the end of the day", "خصوصًا آخر اليوم") },
        { v: "tired", t: T("Tired", "متعبة"), s: T("Long hours on screens", "ساعات طويلة على الشاشات") },
        { v: "hot", t: T("Hot or irritated", "ساخنة أو متهيّجة"), s: T("Sun, wind and dust", "الشمس والهواء والتراب") },
        { v: "lenses", t: T("I wear lenses", "أستخدم عدسات"), s: T("Need gentle comfort", "أحتاج راحة لطيفة") },
      ],
    },
    {
      q: T("When do you notice it most?", "متى تلاحظ ذلك أكثر؟"),
      options: [
        { v: "screen", t: T("At the screen", "أمام الشاشة"), s: T("Work and phone time", "الشغل والموبايل") },
        { v: "outdoor", t: T("Outdoors", "في الخارج"), s: T("Heat and sun", "الحر والشمس") },
        { v: "morning", t: T("In the morning", "الصبح"), s: T("Right after waking up", "أول ما أصحى") },
        { v: "always", t: T("Most of the day", "معظم اليوم"), s: T("It comes and goes", "يروح ويجي") },
      ],
    },
  ],
  skin: [
    {
      q: T("How does your skin feel?", "كيف تشعر ببشرتك؟"),
      options: [
        { v: "dry", t: T("Dry or tight", "جافة أو مشدودة"), s: T("Needs deep hydration", "تحتاج ترطيب عميق") },
        { v: "oily", t: T("Oily", "دهنية"), s: T("Light hydration, no shine", "ترطيب خفيف بدون لمعة") },
        { v: "combo", t: T("Combination", "مختلطة"), s: T("Dry in some places", "جافة في بعض الأماكن") },
        { v: "sensitive", t: T("Sensitive", "حساسة"), s: T("Gentle, fragrance-free care", "عناية لطيفة بدون عطور") },
      ],
    },
    {
      q: T("What would you like to add to your routine?", "ماذا تريد أن تضيف لروتينك؟"),
      options: [
        { v: "lotion", t: T("Hydrating lotion", "لوشن مرطب"), s: T("A daily hydration step", "خطوة ترطيب يومية") },
        { v: "mask", t: T("Sheet mask", "ماسك ورقي"), s: T("A quick hydration boost", "ترطيب سريع") },
        { v: "cleanser", t: T("Cleanser", "غسول"), s: T("Clean without drying out", "تنظيف بدون جفاف") },
        { v: "unsure", t: T("Not sure yet", "لسه مش متأكد"), s: T("Show me the range", "اعرض لي المنتجات") },
      ],
    },
  ],
};

// Result when the answer has no single product: the brand itself.
export const QUIZ_BRAND_RESULT = {
  heat: T("Deep Heat", "ديب هيت"),
  freeze: T("Deep Freeze", "ديب فريز"),
  dual: T("Deep Relief", "ديب ريليف"),
  eye: T("Rohto", "روتو"),
  skin: T("Hada Labo Tokyo", "Hada Labo Tokyo"),
};

export const QUIZ_COPY = {
  question: T("Question {n} of {total}", "السؤال {n} من {total}"),
  lead: T("What are you looking for today?", "عن ماذا تبحث اليوم؟"),
  result: T("Our recommendation", "نرشّح لك"),
  again: T("Start again", "ابدأ من جديد"),
  back: T("Back", "رجوع"),
};
