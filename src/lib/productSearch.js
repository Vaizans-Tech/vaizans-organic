// Keyword search for the storefront product list.
//
// - Splits the query into words; every word must match somewhere (any order).
//   If no product matches all words, products matching any word are shown instead.
// - Looks in name, category, descriptions, benefits, ingredients and origin.
// - Understands common English / Banglish spellings (gur, honey, ghee, khejur...).
// - Partial typing works: the first 2 letters of a Bangla word ("খে", "মধ") or of an
//   English / Banglish word ("gu", "ho") are enough.
// - Tolerates small Bangla spelling mistakes ("খজুর", "মদু", "গুর") via fold().
// - Ranks name matches above category matches above description matches.

// Bangla letters like ড় can be typed as one or two code points; NFC makes them
// match. Zero-width joiners from some keyboards are removed too.
export const normalize = (text) =>
  (text || "")
    .normalize("NFC")
    .replace(/[‌‍]/g, "")
    .toLowerCase()
    .trim();

// English / Banglish / common misspellings -> Bangla word used on the site.
// New products are still found by their Bangla text without adding anything here.
const SYNONYMS = {
  gur: "গুড়", gud: "গুড়", guur: "গুড়", jaggery: "গুড়", "গুর": "গুড়",
  khejur: "খেজুর", khejurer: "খেজুর", date: "খেজুর", dates: "খেজুর",
  patali: "পাটালি", pathali: "পাটালি",
  jhola: "ঝোলা", jola: "ঝোলা", liquid: "ঝোলা",
  danadar: "দানাদার", dana: "দানাদার", granular: "দানাদার",
  modhu: "মধু", madhu: "মধু", honey: "মধু",
  ghee: "ঘি", ghi: "ঘি",
  tel: "তেল", oil: "তেল",
  sorisha: "সরিষা", shorisha: "সরিষা", sorsha: "সরিষা", mustard: "সরিষা",
  kalojira: "কালোজিরা", kalijira: "কালোজিরা", "black seed": "কালোজিরা",
  lichu: "লিচু", litchi: "লিচু", lychee: "লিচু",
  surjomukhi: "সূর্যমুখী", sunflower: "সূর্যমুখী",
  murgi: "মুরগী", chicken: "মুরগী",
  organic: "অর্গানিক", khati: "খাঁটি", pure: "খাঁটি",
};

// Fields to search, with how much a match in each one counts
const FIELDS = [
  ["name", 10],
  ["category", 6],
  ["description", 3],
  ["benefits", 2],
  ["detailedDescription", 1],
  ["ingredients", 1],
  ["origin", 1],
];

function fieldText(product, field) {
  const value = product[field];
  return normalize(Array.isArray(value) ? value.join(" ") : value);
}

// ---------- fuzzy Bangla matching ----------
// Folds a Bangla string to a rough "sound skeleton" so small spelling
// differences still match: vowel signs, hasanta, chandrabindu and nukta are
// dropped, and letters that sound alike are merged (ধ→দ, ঘ→গ, শ/ষ→স, ড়→র ...).
const FOLD_MAP = {
  "খ": "ক", "ঘ": "গ", "ছ": "চ", "ঝ": "জ", "ঠ": "ট", "ঢ": "ড", "থ": "ত",
  "ধ": "দ", "ফ": "প", "ভ": "ব", "ণ": "ন", "শ": "স", "ষ": "স", "য": "জ",
  "ং": "ঙ", "ঈ": "ই", "ঊ": "উ", "ঐ": "এ", "ঔ": "ও",
};

export function fold(text) {
  return normalize(text)
    .replace(/ড়|ঢ়/g, "র") // ড় ঢ় -> র
    .replace(/য়/g, "") // য় (glide) -> drop
    .replace(/[া-ৌৗ্ঁ়]/g, "") // vowel signs, hasanta, chandrabindu, nukta
    .replace(/[ঀ-৿]/g, (ch) => FOLD_MAP[ch] || ch)
    .replace(/\s+/g, " ");
}

const isLatin = (word) => /^[a-z ]+$/.test(word);

// A word can match as typed, through its Bangla equivalent, or - for English /
// Banglish words of 2+ letters - as the start of a known word ("gu" -> gur)
function variants(word) {
  const out = new Set([word]);
  if (SYNONYMS[word]) out.add(normalize(SYNONYMS[word]));
  if (isLatin(word) && word.length >= 2) {
    for (const [key, bangla] of Object.entries(SYNONYMS)) {
      if (key.startsWith(word)) out.add(normalize(bangla));
    }
  }
  return [...out];
}

function splitWords(query) {
  const q = normalize(query);
  if (!q) return [];
  // Keep two-word synonyms such as "black seed" together
  const multi = Object.keys(SYNONYMS).filter((k) => k.includes(" ") && q.includes(k));
  let rest = q;
  for (const phrase of multi) rest = rest.replace(phrase, " ");
  return [...multi, ...rest.split(/[\s,।;]+/).filter(Boolean)];
}

// Fuzzy matching only looks at these short fields; in long descriptions a
// 2-3 letter sound skeleton would match almost everything.
const FUZZY_FIELDS = new Set(["name", "category"]);

// Score of one word against one product: { exact, fuzzy } (0 = no match).
function wordScore(texts, folded, word) {
  let exact = 0;
  let fuzzy = 0;
  const needles = variants(word);
  // Only fold Bangla needles with at least 2 letters left, to avoid noise
  const fuzzyNeedles = needles
    .filter((v) => !isLatin(v))
    .map(fold)
    .filter((f) => f.replace(/\s/g, "").length >= 2);

  for (const [field, weight] of FIELDS) {
    const text = texts[field];
    if (!text) continue;
    // A single typed letter only matches names and categories
    if (word.length < 2 && !FUZZY_FIELDS.has(field)) continue;
    for (const v of needles) {
      if (text.includes(v)) {
        // Bonus when the field starts with the word (e.g. typing the product name)
        exact = Math.max(exact, weight + (text.startsWith(v) ? 2 : 0));
      }
    }
    if (FUZZY_FIELDS.has(field)) {
      for (const f of fuzzyNeedles) {
        if (folded[field].includes(f)) {
          fuzzy = Math.max(fuzzy, weight / 2 + (folded[field].startsWith(f) ? 1 : 0));
        }
      }
    }
  }
  return { exact, fuzzy };
}

export function searchProducts(products, query) {
  const words = splitWords(query);
  if (words.length === 0) return products;

  const scored = products.map((product, index) => {
    const texts = Object.fromEntries(FIELDS.map(([f]) => [f, fieldText(product, f)]));
    const folded = Object.fromEntries(FIELDS.map(([f]) => [f, fold(texts[f])]));
    const scores = words.map((w) => wordScore(texts, folded, w));
    return {
      product,
      index,
      exactMatched: scores.filter((s) => s.exact > 0).length,
      exactScore: scores.reduce((a, s) => a + s.exact, 0),
      fuzzyMatched: scores.filter((s) => s.exact > 0 || s.fuzzy > 0).length,
      fuzzyScore: scores.reduce((a, s) => a + Math.max(s.exact, s.fuzzy), 0),
    };
  });

  // Try the strictest tier first and fall back only when it finds nothing:
  // exact match on every word -> fuzzy match on every word -> exact on any word -> fuzzy on any word
  const n = words.length;
  const tiers = [
    [(r) => r.exactMatched === n, "exactMatched", "exactScore"],
    [(r) => r.fuzzyMatched === n, "fuzzyMatched", "fuzzyScore"],
    [(r) => r.exactMatched > 0, "exactMatched", "exactScore"],
    [(r) => r.fuzzyMatched > 0, "fuzzyMatched", "fuzzyScore"],
  ];
  let results = [];
  let matchedKey = "exactMatched";
  let scoreKey = "exactScore";
  for (const [test, mKey, sKey] of tiers) {
    results = scored.filter(test);
    if (results.length > 0) {
      matchedKey = mKey;
      scoreKey = sKey;
      break;
    }
  }

  return results
    .map((r) => ({ ...r, matched: r[matchedKey], score: r[scoreKey] }))
    .sort((a, b) => b.matched - a.matched || b.score - a.score || a.index - b.index)
    .map((r) => r.product);
}
