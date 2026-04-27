/**
 * Static gold product catalogue.
 * Prices are fetched dynamically — this file holds identity & display data only.
 *
 * Fields per item:
 *   id        – unique slug (React key, route param)
 *   category  – 'coins' | 'bars' | 'jewelry' | 'scrap'
 *   karat     – numeric karat value
 *   weightG   – weight in grams (null = price is per-gram, i.e. scrap/jewelry)
 *   nameAr / nameEn – bilingual display name
 *   noteAr / noteEn – bilingual footnote ('' if none)
 */

export const JEWELRY = [
  {
    id: 'jewelry-wrought-gold',
    category: 'jewelry',
    karat: 21,
    weightG: null,
    nameAr: 'الذهب المشغول',
    nameEn: 'Wrought Gold Jewelry',
    noteAr: 'عيار 21 للبيع (من غير مصنعية) — المصنعية تختلف حسب نوع القطعة',
    noteEn: '21 Karat for sale (excluding workmanship fee) — workmanship fee varies by piece type',
  },
]

export const SCRAP = [
  {
    id: 'scrap-21',
    category: 'scrap',
    karat: 21,
    weightG: null,
    nameAr: 'الذهب الخردة عيار 21',
    nameEn: 'Gold Scrap – 21 Karat',
    noteAr: 'سعر الجرام — يُحسب على الوزن الصافي بعد الفحص',
    noteEn: 'Price per gram — calculated on net weight after inspection',
  },
  {
    id: 'scrap-18',
    category: 'scrap',
    karat: 18,
    weightG: null,
    nameAr: 'الذهب الخردة عيار 18',
    nameEn: 'Gold Scrap – 18 Karat',
    noteAr: 'سعر الجرام — يُحسب على الوزن الصافي بعد الفحص',
    noteEn: 'Price per gram — calculated on net weight after inspection',
  },
  {
    id: 'scrap-14',
    category: 'scrap',
    karat: 14,
    weightG: null,
    nameAr: 'الذهب الخردة عيار 14',
    nameEn: 'Gold Scrap – 14 Karat',
    noteAr: 'سعر الجرام — يُحسب على الوزن الصافي بعد الفحص',
    noteEn: 'Price per gram — calculated on net weight after inspection',
  },
]

export const COINS = [
  {
    id: 'coin-rashadi-sultan-22',
    category: 'coins',
    karat: 22,
    weightG: 7.216,
    nameAr: 'ليرة رشادي ختم سلطة عيار 22',
    nameEn: 'Rashadi Lira – Sultan Stamp – 22K',
    noteAr: 'عملة ذهبية عثمانية تحمل ختم السلطة الرسمي',
    noteEn: 'Ottoman gold coin bearing the official Sultan stamp',
  },
  {
    id: 'coin-english-original-22',
    category: 'coins',
    karat: 22,
    weightG: 7.988,
    nameAr: 'ليرة إنجليزي أصلي عيار 22',
    nameEn: 'British Sovereign – Original – 22K',
    noteAr: 'سوفرين بريطاني أصلي بدون ختم',
    noteEn: 'Authentic British Sovereign without additional stamp',
  },
  {
    id: 'coin-english-sultan-22',
    category: 'coins',
    karat: 22,
    weightG: 7.988,
    nameAr: 'ليرة إنجليزي ختم سلطة عيار 22',
    nameEn: 'British Sovereign – Sultan Stamp – 22K',
    noteAr: 'سوفرين بريطاني يحمل ختم السلطة الرسمي',
    noteEn: 'British Sovereign bearing the official Sultan stamp',
  },
  {
    id: 'coin-english-sultan-21',
    category: 'coins',
    karat: 21,
    weightG: 7.988,
    nameAr: 'ليرة إنجليزي ختم سلطة عيار 21',
    nameEn: 'British Sovereign – Sultan Stamp – 21K',
    noteAr: 'سوفرين بريطاني يحمل ختم السلطة الرسمي عيار 21',
    noteEn: 'British Sovereign bearing the official Sultan stamp, 21K',
  },
]

export const SWISS_BARS = [
  {
    id: 'bar-swiss-barcode-24-31g',
    category: 'bars',
    karat: 24,
    weightG: 31.1,
    nameAr: 'أونصة سويسري باركود عيار 24 وزن 31.1 جرام',
    nameEn: 'Swiss Bar – Barcode – 24K – 31.1g',
    noteAr: 'سبيكة سويسرية معتمدة مع باركود للتحقق من الأصالة، وزن أونصة تروي',
    noteEn: 'Certified Swiss bar with authenticity barcode, Troy ounce weight',
  },
  {
    id: 'bar-swiss-10g-ayat-alkursi',
    category: 'bars',
    karat: 24,
    weightG: 10,
    nameAr: 'أونصة سويسري 10 جرام سورة الكرسي',
    nameEn: 'Swiss Bar – 10g – Ayat Al-Kursi',
    noteAr: 'سبيكة سويسرية عيار 24، وزن 10 جرام، منقوش عليها آية الكرسي',
    noteEn: '24K Swiss bar weighing 10g, engraved with Ayat Al-Kursi',
  },
]

export const LOCAL_BARS = [
  {
    id: 'bar-local-31g',
    category: 'bars',
    karat: 24,
    weightG: 31.1,
    nameAr: 'سبيكة محلية 31.1 جرام عيار 24',
    nameEn: 'Local Bar – 31.1g – 24K',
    noteAr: 'سبيكة ذهب محلية معتمدة بوزن أونصة تروي',
    noteEn: 'Certified local gold bar, Troy ounce weight',
  },
  {
    id: 'bar-local-20g',
    category: 'bars',
    karat: 24,
    weightG: 20,
    nameAr: 'سبيكة محلية 20 جرام عيار 24',
    nameEn: 'Local Bar – 20g – 24K',
    noteAr: 'سبيكة ذهب محلية معتمدة بوزن 20 جرام',
    noteEn: 'Certified local gold bar, 20 gram weight',
  },
  {
    id: 'bar-local-5g',
    category: 'bars',
    karat: 24,
    weightG: 5,
    nameAr: 'سبيكة محلية 5 جرام عيار 24',
    nameEn: 'Local Bar – 5g – 24K',
    noteAr: 'سبيكة ذهب محلية معتمدة بوزن 5 جرام',
    noteEn: 'Certified local gold bar, 5 gram weight',
  },
  {
    id: 'bar-local-1g',
    category: 'bars',
    karat: 24,
    weightG: 1,
    nameAr: 'سبيكة محلية 1 جرام عيار 24',
    nameEn: 'Local Bar – 1g – 24K',
    noteAr: 'سبيكة ذهب محلية معتمدة بوزن 1 جرام',
    noteEn: 'Certified local gold bar, 1 gram weight',
  },
]

export const ALL_GOLD_ITEMS = [
  ...JEWELRY,
  ...SCRAP,
  ...COINS,
  ...SWISS_BARS,
  ...LOCAL_BARS,
]

export const getItemById = (id) =>
  ALL_GOLD_ITEMS.find((item) => item.id === id) ?? null
