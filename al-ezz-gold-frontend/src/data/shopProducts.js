/**
 * All products shown on the Shop page.
 * Prices are mock — replace with API data when backend is ready.
 *
 * Shape per product:
 *   id, category, karat, weightG (null = price is per-gram)
 *   nameAr, nameEn, descAr, descEn
 *   prices: { ILS, USD, JOD }
 */

export const SHOP_PRODUCTS = [

  /* ── Jewelry ────────────────────────────────────────────── */
  {
    id: 'shop-ring-21',
    category: 'jewelry',
    karat: 21,
    weightG: 7,
    nameAr: 'خاتم ذهب عيار 21',
    nameEn: 'Gold Ring – 21 Karat',
    descAr: 'خاتم ذهب أنيق بتصميم كلاسيكي، مناسب للرجال والنساء',
    descEn: 'Elegant gold ring with a classic design, suitable for men and women',
    prices: { ILS: 2800,  USD: 755,  JOD: 536  },
  },
  {
    id: 'shop-necklace-21',
    category: 'jewelry',
    karat: 21,
    weightG: 25,
    nameAr: 'سلسلة ذهب عيار 21',
    nameEn: 'Gold Necklace – 21 Karat',
    descAr: 'سلسلة ذهب ناعمة بطول 50 سم، تصميم إيطالي أنيق',
    descEn: 'Slim gold chain necklace, 50 cm, elegant Italian design',
    prices: { ILS: 9500,  USD: 2558, JOD: 1815 },
  },
  {
    id: 'shop-bracelet-21',
    category: 'jewelry',
    karat: 21,
    weightG: 18,
    nameAr: 'أسورة ذهب عيار 21',
    nameEn: 'Gold Bracelet – 21 Karat',
    descAr: 'أسورة ذهب متينة بتصميم كلاسيكي، مثالية للهدايا',
    descEn: 'Durable gold bracelet with classic design, perfect for gifting',
    prices: { ILS: 6800,  USD: 1831, JOD: 1300 },
  },
  {
    id: 'shop-earrings-18',
    category: 'jewelry',
    karat: 18,
    weightG: 5,
    nameAr: 'حلق ذهب عيار 18',
    nameEn: 'Gold Earrings – 18 Karat',
    descAr: 'حلق ذهب خفيف وأنيق بتصميم دائري بسيط',
    descEn: 'Light and elegant gold earrings with a simple circular design',
    prices: { ILS: 1650,  USD: 444,  JOD: 315  },
  },
  {
    id: 'shop-pendant-21',
    category: 'jewelry',
    karat: 21,
    weightG: 8,
    nameAr: 'دلاية ذهب عيار 21',
    nameEn: 'Gold Pendant – 21 Karat',
    descAr: 'دلاية ذهب بتصميم هندسي مميز، تُباع بدون سلسلة',
    descEn: 'Gold pendant with a distinctive geometric design, sold without chain',
    prices: { ILS: 3200,  USD: 861,  JOD: 611  },
  },
  {
    id: 'shop-bangle-21',
    category: 'jewelry',
    karat: 21,
    weightG: 35,
    nameAr: 'غوايش ذهب عيار 21',
    nameEn: 'Gold Bangle – 21 Karat',
    descAr: 'غوايش ذهب صلب مناسب للاستخدام اليومي',
    descEn: 'Solid gold bangle suitable for everyday wear',
    prices: { ILS: 12500, USD: 3365, JOD: 2389 },
  },

  /* ── Coins ──────────────────────────────────────────────── */
  {
    id: 'coin-rashadi-sultan-22',
    category: 'coins',
    karat: 22,
    weightG: 7.216,
    nameAr: 'ليرة رشادي ختم سلطة عيار 22',
    nameEn: 'Rashadi Lira – Sultan Stamp – 22K',
    descAr: 'عملة ذهبية عثمانية نادرة تحمل ختم السلطة الرسمي، حالة ممتازة',
    descEn: 'Rare Ottoman gold coin with official Sultan stamp, excellent condition',
    prices: { ILS: 2100,  USD: 565,  JOD: 401  },
  },
  {
    id: 'coin-english-original-22',
    category: 'coins',
    karat: 22,
    weightG: 7.988,
    nameAr: 'ليرة إنجليزي أصلي عيار 22',
    nameEn: 'British Sovereign – Original – 22K',
    descAr: 'سوفرين بريطاني أصلي بدون ختم، محفوظ في حالة ممتازة',
    descEn: 'Authentic British Sovereign without stamp, in excellent preserved condition',
    prices: { ILS: 2380,  USD: 640,  JOD: 454  },
  },
  {
    id: 'coin-english-sultan-22',
    category: 'coins',
    karat: 22,
    weightG: 7.988,
    nameAr: 'ليرة إنجليزي ختم سلطة عيار 22',
    nameEn: 'British Sovereign – Sultan Stamp – 22K',
    descAr: 'سوفرين بريطاني يحمل ختم السلطة الرسمي، عيار 22 مضمون',
    descEn: 'British Sovereign with official Sultan stamp, guaranteed 22 Karat purity',
    prices: { ILS: 2290,  USD: 616,  JOD: 437  },
  },
  {
    id: 'coin-english-sultan-21',
    category: 'coins',
    karat: 21,
    weightG: 7.988,
    nameAr: 'ليرة إنجليزي ختم سلطة عيار 21',
    nameEn: 'British Sovereign – Sultan Stamp – 21K',
    descAr: 'سوفرين بريطاني يحمل ختم السلطة الرسمي، عيار 21',
    descEn: 'British Sovereign with official Sultan stamp, 21 Karat purity',
    prices: { ILS: 2185,  USD: 588,  JOD: 417  },
  },

  /* ── Bars ───────────────────────────────────────────────── */
  {
    id: 'bar-swiss-barcode-24-31g',
    category: 'bars',
    karat: 24,
    weightG: 31.1,
    nameAr: 'أونصة سويسري باركود عيار 24 — 31.1 جرام',
    nameEn: 'Swiss Bar – Barcode – 24K – 31.1g',
    descAr: 'سبيكة سويسرية معتمدة مع باركود للتحقق من الأصالة، وزن أونصة تروي كاملة',
    descEn: 'Certified Swiss bar with authenticity barcode, full Troy ounce weight',
    prices: { ILS: 11100, USD: 2985, JOD: 2120 },
  },
  {
    id: 'bar-swiss-10g-ayat-alkursi',
    category: 'bars',
    karat: 24,
    weightG: 10,
    nameAr: 'سبيكة سويسري 10 جرام سورة الكرسي',
    nameEn: 'Swiss Bar – 10g – Ayat Al-Kursi',
    descAr: 'سبيكة سويسرية عيار 24 بنقش آية الكرسي، هدية مميزة ذات قيمة روحية',
    descEn: '24K Swiss bar engraved with Ayat Al-Kursi — a meaningful and unique gift',
    prices: { ILS: 3570,  USD: 960,  JOD: 682  },
  },
  {
    id: 'bar-local-31g',
    category: 'bars',
    karat: 24,
    weightG: 31.1,
    nameAr: 'سبيكة محلية 31.1 جرام عيار 24',
    nameEn: 'Local Bar – 31.1g – 24K',
    descAr: 'سبيكة ذهب محلية معتمدة بوزن أونصة تروي كاملة',
    descEn: 'Certified local gold bar, full Troy ounce weight',
    prices: { ILS: 10850, USD: 2918, JOD: 2072 },
  },
  {
    id: 'bar-local-20g',
    category: 'bars',
    karat: 24,
    weightG: 20,
    nameAr: 'سبيكة محلية 20 جرام عيار 24',
    nameEn: 'Local Bar – 20g – 24K',
    descAr: 'سبيكة ذهب محلية معتمدة بوزن 20 جرام',
    descEn: 'Certified local gold bar, 20 gram weight',
    prices: { ILS: 6980,  USD: 1878, JOD: 1334 },
  },
  {
    id: 'bar-local-5g',
    category: 'bars',
    karat: 24,
    weightG: 5,
    nameAr: 'سبيكة محلية 5 جرام عيار 24',
    nameEn: 'Local Bar – 5g – 24K',
    descAr: 'سبيكة ذهب محلية معتمدة بوزن 5 جرام، مثالية للادخار',
    descEn: 'Certified local gold bar, 5 gram — ideal for savings',
    prices: { ILS: 1745,  USD: 470,  JOD: 334  },
  },
  {
    id: 'bar-local-1g',
    category: 'bars',
    karat: 24,
    weightG: 1,
    nameAr: 'سبيكة محلية 1 جرام عيار 24',
    nameEn: 'Local Bar – 1g – 24K',
    descAr: 'سبيكة ذهب محلية معتمدة بوزن 1 جرام، مدخل رائع للاستثمار',
    descEn: 'Certified local gold bar, 1 gram — great entry point for investment',
    prices: { ILS: 352,   USD: 95,   JOD: 67   },
  },

  /* ── Scrap ──────────────────────────────────────────────── */
  {
    id: 'scrap-21',
    category: 'scrap',
    karat: 21,
    weightG: null,
    nameAr: 'الذهب الخردة عيار 21',
    nameEn: 'Gold Scrap – 21 Karat',
    descAr: 'نشتري الذهب القديم والكسر عيار 21 بأفضل أسعار السوق',
    descEn: 'We buy old gold and scrap at 21K at the best market prices',
    prices: { ILS: 308,   USD: 83,   JOD: 59   },
  },
  {
    id: 'scrap-18',
    category: 'scrap',
    karat: 18,
    weightG: null,
    nameAr: 'الذهب الخردة عيار 18',
    nameEn: 'Gold Scrap – 18 Karat',
    descAr: 'نشتري الذهب القديم والكسر عيار 18 بأفضل أسعار السوق',
    descEn: 'We buy old gold and scrap at 18K at the best market prices',
    prices: { ILS: 264,   USD: 71,   JOD: 50   },
  },
  {
    id: 'scrap-14',
    category: 'scrap',
    karat: 14,
    weightG: null,
    nameAr: 'الذهب الخردة عيار 14',
    nameEn: 'Gold Scrap – 14 Karat',
    descAr: 'نشتري الذهب القديم والكسر عيار 14 بأفضل أسعار السوق',
    descEn: 'We buy old gold and scrap at 14K at the best market prices',
    prices: { ILS: 205,   USD: 55,   JOD: 39   },
  },
]

/* ─── Filter metadata ──────────────────────────────────── */

export const KARATS = [24, 22, 21, 18, 14]

export const PRODUCT_CATEGORIES = [
  { key: 'jewelry', labelAr: 'مشغولات', labelEn: 'Jewelry' },
  { key: 'coins',   labelAr: 'عملات',   labelEn: 'Coins'   },
  { key: 'bars',    labelAr: 'سبائك',   labelEn: 'Bars'    },
  { key: 'scrap',   labelAr: 'خردة',    labelEn: 'Scrap'   },
]

export const WEIGHT_RANGES = [
  { key: 'all',   labelAr: 'جميع الأوزان', labelEn: 'All Weights', min: 0,  max: Infinity },
  { key: '1-5',   labelAr: '1 — 5 جرام',   labelEn: '1 — 5g',     min: 1,  max: 5        },
  { key: '5-20',  labelAr: '5 — 20 جرام',  labelEn: '5 — 20g',    min: 5,  max: 20       },
  { key: '20-50', labelAr: '20 — 50 جرام', labelEn: '20 — 50g',   min: 20, max: 50       },
  { key: '50+',   labelAr: '50 جرام فأكثر',labelEn: '50g+',       min: 50, max: Infinity },
]
