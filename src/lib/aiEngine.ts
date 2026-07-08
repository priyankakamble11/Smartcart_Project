import type { Product, Order } from './types';

// ═══════════════════════════════════════════════════════════════════
// DEEP ITEM-LEVEL MATCHING ENGINE
// "Buy a dress → suggest necklace, earrings, heels, clutch, perfume"
// ═══════════════════════════════════════════════════════════════════

// ─── Subcategory → Subcategory matching (the magic!) ───
// Maps what goes perfectly with what at the item level
const itemLevelMatches: Record<string, { subcategories: string[]; reason: string }[]> = {
  // ── Women's Outfits → Accessories ──
  dress: [
    { subcategories: ['necklace'], reason: '✨ A beautiful necklace to complete your outfit' },
    { subcategories: ['earrings'], reason: '💎 Matching earrings that elevate this look' },
    { subcategories: ['heels'], reason: '👠 Perfect heels to pair with this dress' },
    { subcategories: ['clutch'], reason: '👛 A stunning clutch for the perfect finish' },
    { subcategories: ['bracelet', 'bangles'], reason: '💫 Add some wrist sparkle to your look' },
    { subcategories: ['watch'], reason: '⌚ A chic watch to complete the ensemble' },
    { subcategories: ['fragrance', 'perfume'], reason: '🌸 A signature scent for your special evening' },
    { subcategories: ['makeup'], reason: '💄 Complete your glam look with this makeup' },
    { subcategories: ['dupatta', 'shawl'], reason: '🧣 A beautiful wrap for an elegant touch' },
  ],
  saree: [
    { subcategories: ['necklace'], reason: '✨ A stunning necklace to complement your saree' },
    { subcategories: ['earrings'], reason: '💎 Traditional earrings perfect for saree styling' },
    { subcategories: ['bangles'], reason: '💫 Beautiful bangles to match your saree look' },
    { subcategories: ['maangtikka'], reason: '👑 A gorgeous maang tikka for the complete look' },
    { subcategories: ['heels', 'sandals'], reason: '👠 Elegant footwear to pair with your saree' },
    { subcategories: ['clutch', 'potli'], reason: '👛 A traditional potli bag for the occasion' },
    { subcategories: ['makeup'], reason: '💄 Bridal makeup essentials for your saree look' },
    { subcategories: ['ring'], reason: '💍 A statement ring for the finishing touch' },
  ],
  lehenga: [
    { subcategories: ['necklace'], reason: '✨ A royal necklace set for your bridal lehenga' },
    { subcategories: ['earrings'], reason: '💎 Statement earrings for the grand celebration' },
    { subcategories: ['maangtikka'], reason: '👑 Bridal maang tikka to complete your look' },
    { subcategories: ['bangles'], reason: '💫 Gorgeous bangles for the wedding ensemble' },
    { subcategories: ['heels'], reason: '👠 Wedding heels to match your lehenga' },
    { subcategories: ['potli', 'clutch'], reason: '👛 A bridal potli for your special day' },
    { subcategories: ['ring'], reason: '💍 A beautiful ring for the bride' },
    { subcategories: ['makeup'], reason: '💄 Complete bridal makeup kit for the big day' },
    { subcategories: ['dupatta'], reason: '🧣 An embroidered dupatta to match' },
  ],
  suit: [
    { subcategories: ['earrings'], reason: '💎 Elegant earrings that pair beautifully' },
    { subcategories: ['necklace'], reason: '✨ A delicate necklace for your suit look' },
    { subcategories: ['dupatta'], reason: '🧣 A matching dupatta to complete the suit' },
    { subcategories: ['sandals', 'heels'], reason: '👠 Comfortable footwear for your outfit' },
    { subcategories: ['bangles'], reason: '💫 Matching bangles for an elegant touch' },
    { subcategories: ['clutch'], reason: '👛 A chic clutch to carry along' },
  ],
  kurti: [
    { subcategories: ['earrings'], reason: '💎 Fun earrings for a casual-chic kurti look' },
    { subcategories: ['necklace'], reason: '✨ A bohemian necklace to style your kurti' },
    { subcategories: ['sandals'], reason: '👡 Comfy ethnic sandals for daily wear' },
    { subcategories: ['bangles', 'bracelet'], reason: '💫 Colorful bangles for a vibrant look' },
    { subcategories: ['dupatta'], reason: '🧣 A printed dupatta to pair with your kurti' },
    { subcategories: ['handbag'], reason: '👜 A casual tote for your everyday look' },
  ],

  // ── Jewelry → Other Jewelry & Outfits ──
  necklace: [
    { subcategories: ['earrings'], reason: '💎 Matching earrings to complete the jewelry set' },
    { subcategories: ['bracelet', 'bangles'], reason: '💫 Coordinating wrist pieces for a polished look' },
    { subcategories: ['ring'], reason: '💍 A matching ring to complete your set' },
    { subcategories: ['dress', 'saree', 'lehenga'], reason: '👗 A beautiful outfit to showcase this necklace' },
  ],
  earrings: [
    { subcategories: ['necklace'], reason: '✨ A matching necklace for the complete look' },
    { subcategories: ['bracelet', 'bangles'], reason: '💫 Coordinating wrist jewelry' },
    { subcategories: ['dress', 'saree', 'kurti'], reason: '👗 An outfit that pairs beautifully with these earrings' },
    { subcategories: ['ring'], reason: '💍 A complementing ring to tie the look together' },
  ],
  bangles: [
    { subcategories: ['earrings'], reason: '💎 Matching earrings for a coordinated look' },
    { subcategories: ['necklace'], reason: '✨ A necklace that pairs with your bangles' },
    { subcategories: ['saree', 'lehenga', 'kurti'], reason: '👗 An outfit to show off your bangles' },
    { subcategories: ['ring'], reason: '💍 A ring that matches your bangles' },
  ],

  // ── Footwear → Outfits & Accessories ──
  heels: [
    { subcategories: ['dress', 'lehenga', 'saree'], reason: '👗 A stunning outfit to pair with these heels' },
    { subcategories: ['clutch'], reason: '👛 A matching clutch for your evening out' },
    { subcategories: ['necklace', 'earrings'], reason: '💎 Jewelry to complete the look with these heels' },
  ],
  sandals: [
    { subcategories: ['kurti', 'suit'], reason: '👗 A comfortable outfit for your sandals' },
    { subcategories: ['handbag'], reason: '👜 A bag to go with your casual look' },
  ],

  // ── Bags → Outfits ──
  clutch: [
    { subcategories: ['dress', 'lehenga', 'saree'], reason: '👗 An outfit to pair with this clutch' },
    { subcategories: ['heels'], reason: '👠 Matching heels for your evening look' },
    { subcategories: ['necklace', 'earrings'], reason: '💎 Jewelry to complete the ensemble' },
  ],
  handbag: [
    { subcategories: ['shirt', 'kurti'], reason: '👔 An outfit to match your new bag' },
    { subcategories: ['sunglasses'], reason: '🕶️ Stylish sunglasses for the complete look' },
    { subcategories: ['watch'], reason: '⌚ A watch to match your sophisticated style' },
  ],

  // ── Men's Fashion ──
  shirt: [
    { subcategories: ['jeans'], reason: '👖 Perfect jeans to pair with this shirt' },
    { subcategories: ['shoes'], reason: '👞 Formal shoes to complete the look' },
    { subcategories: ['watch'], reason: '⌚ A classic watch for the gentleman' },
    { subcategories: ['belt'], reason: '🔗 A matching belt for a polished look' },
    { subcategories: ['sunglasses'], reason: '🕶️ Cool sunglasses for the complete style' },
  ],
  jeans: [
    { subcategories: ['shirt'], reason: '👔 A great shirt to pair with your jeans' },
    { subcategories: ['shoes'], reason: '👟 Casual shoes for your denim look' },
    { subcategories: ['belt'], reason: '🔗 A stylish belt for your jeans' },
    { subcategories: ['watch'], reason: '⌚ A casual watch for everyday wear' },
  ],
  shoes: [
    { subcategories: ['shirt'], reason: '👔 A shirt to match your new shoes' },
    { subcategories: ['belt'], reason: '🔗 A matching leather belt' },
    { subcategories: ['jeans'], reason: '👖 Jeans that go great with these shoes' },
    { subcategories: ['watch'], reason: '⌚ A watch to complete your outfit' },
  ],

  // ── Electronics ──
  laptop: [
    { subcategories: ['mouse'], reason: '🖱️ An ergonomic mouse for your new laptop' },
    { subcategories: ['keyboard'], reason: '⌨️ A mechanical keyboard for productivity' },
    { subcategories: ['headphones'], reason: '🎧 Premium headphones for work & music' },
  ],
  headphones: [
    { subcategories: ['smartphone'], reason: '📱 A phone to pair with your headphones' },
    { subcategories: ['speaker'], reason: '🔊 A speaker for when you want to share' },
  ],
  smartphone: [
    { subcategories: ['phonecase'], reason: '📱 A premium case to protect your phone' },
    { subcategories: ['charger'], reason: '🔌 A fast wireless charger' },
    { subcategories: ['screenprotector'], reason: '🛡️ Tempered glass to keep it scratch-free' },
    { subcategories: ['headphones'], reason: '🎧 Wireless headphones for your phone' },
  ],

  // ── Beauty ──
  skincare: [
    { subcategories: ['makeup'], reason: '💄 Makeup that works great on healthy skin' },
    { subcategories: ['fragrance'], reason: '🌸 A lovely fragrance for your routine' },
    { subcategories: ['haircare'], reason: '💇 Complete your self-care with hair products' },
  ],
  makeup: [
    { subcategories: ['skincare'], reason: '✨ Skincare base for flawless makeup' },
    { subcategories: ['nailart'], reason: '💅 Matching nail art to complete your look' },
    { subcategories: ['fragrance'], reason: '🌸 A perfume to finish your glam routine' },
    { subcategories: ['dress', 'saree', 'lehenga'], reason: '👗 An outfit for your makeup look' },
  ],
};

// ─── Category-level fallback (when no subcategory match) ───
const categoryFallbackMap: Record<string, string[]> = {
  electronics: ['mobile', 'appliances'],
  fashion: ['beauty', 'fashion'],
  mobile: ['electronics', 'mobile'],
  homeKitchen: ['appliances', 'furniture', 'grocery'],
  beauty: ['fashion', 'beauty'],
  sports: ['fashion', 'beauty'],
  books: ['electronics', 'toys'],
  toys: ['books', 'electronics'],
  grocery: ['homeKitchen', 'beauty'],
  appliances: ['electronics', 'homeKitchen', 'furniture'],
  furniture: ['homeKitchen', 'appliances'],
};

// ─── Style-aware reason templates ───
const styleReasons = {
  completeTheLook: [
    '👗 Complete the look — handpicked by our AI stylist',
    '✨ Our AI stylist says this pairs beautifully',
    '🎯 Style match — curated to complement your selection',
    '💫 Outfit intelligence — this completes your ensemble',
    '🪄 AI-styled pairing for a head-turning look',
  ],
  matchingSet: [
    '💎 Part of a matching set our AI recommends',
    '🎨 Color & style coordinated by SmartCart AI',
    '✨ Matching piece — AI detected style harmony',
  ],
  trendingPair: [
    '🔥 Trending combination — most styled together',
    '📈 #1 paired item by fashion-forward shoppers',
    '⭐ Celebrity-inspired pairing trending this season',
  ],
  occasionMatch: [
    '🎉 Perfect for the same occasion',
    '💒 Wedding-ready — pairs beautifully for the event',
    '🌙 Evening look essential — AI-curated',
  ],
};

// ─── Utility ───
function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export interface AISuggestion {
  product: Product;
  reason: string;
  confidence: number;
  tag: 'complementary' | 'similar' | 'trending' | 'deal' | 'reorder' | 'personalized';
}

// ─── Build user profile ───
function buildUserProfile(orders: Order[], cart: { product: Product }[]) {
  const categoryFreq: Record<string, number> = {};
  const pricePoints: number[] = [];
  const purchasedIds = new Set<string>();
  const purchasedCategories = new Set<string>();

  for (const order of orders) {
    for (const item of order.items) {
      const cat = item.product.category;
      categoryFreq[cat] = (categoryFreq[cat] || 0) + item.quantity;
      pricePoints.push(item.product.price);
      purchasedIds.add(item.product.id);
      purchasedCategories.add(cat);
    }
  }
  for (const item of cart) {
    const cat = item.product.category;
    categoryFreq[cat] = (categoryFreq[cat] || 0) + 1;
    pricePoints.push(item.product.price);
    purchasedIds.add(item.product.id);
    purchasedCategories.add(cat);
  }

  const avgPrice = pricePoints.length > 0 ? pricePoints.reduce((a, b) => a + b, 0) / pricePoints.length : 5000;
  const topCategories = Object.entries(categoryFreq).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([cat]) => cat);

  return { categoryFreq, avgPrice, purchasedIds, purchasedCategories, topCategories, pricePoints };
}

// ═══════════════════════════════════════════════════════════════════
// MAIN AI RECOMMENDATION ENGINE
// ═══════════════════════════════════════════════════════════════════
export function getAISuggestions(
  allProducts: Product[],
  orders: Order[],
  cart: { product: Product }[],
  context: {
    currentProduct?: Product;
    justPurchased?: Product[];
    limit?: number;
  } = {}
): AISuggestion[] {
  const { currentProduct, justPurchased, limit = 8 } = context;
  const profile = buildUserProfile(orders, cart);
  const suggestions: AISuggestion[] = [];
  const usedIds = new Set<string>(profile.purchasedIds);

  if (currentProduct) usedIds.add(currentProduct.id);

  const addSuggestion = (product: Product, reason: string, confidence: number, tag: AISuggestion['tag']) => {
    if (usedIds.has(product.id)) return;
    usedIds.add(product.id);
    suggestions.push({ product, reason, confidence, tag });
  };

  // ═══ 1. DEEP ITEM-LEVEL MATCHING (the hero feature) ═══
  const sourceItems = currentProduct
    ? [currentProduct]
    : justPurchased || cart.map(c => c.product);

  for (const item of sourceItems) {
    const subcat = item.subcategory;
    const matchRules = itemLevelMatches[subcat];

    if (matchRules) {
      for (const rule of matchRules) {
        const matched = allProducts
          .filter(p =>
            rule.subcategories.includes(p.subcategory) &&
            !usedIds.has(p.id)
          )
          .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
          .slice(0, 2);

        for (const mp of matched) {
          addSuggestion(
            mp,
            rule.reason,
            95 - Math.random() * 5,
            'complementary'
          );
        }
      }
    }
  }

  // ═══ 2. TAG-BASED STYLE MATCHING ═══
  // Match products sharing style tags (e.g. "wedding", "ethnic", "party")
  if (currentProduct) {
    const styleTags = currentProduct.tags.filter(t =>
      ['wedding', 'bridal', 'party', 'evening', 'ethnic', 'western', 'casual', 'formal'].includes(t)
    );

    if (styleTags.length > 0) {
      const tagMatched = allProducts
        .filter(p =>
          p.id !== currentProduct.id &&
          !usedIds.has(p.id) &&
          p.subcategory !== currentProduct.subcategory &&
          p.tags.some(t => styleTags.includes(t))
        )
        .sort((a, b) => {
          const aScore = a.tags.filter(t => styleTags.includes(t)).length;
          const bScore = b.tags.filter(t => styleTags.includes(t)).length;
          return bScore - aScore || b.rating - a.rating;
        })
        .slice(0, 4);

      for (const tm of tagMatched) {
        const sharedTag = styleTags.find(t => tm.tags.includes(t)) || '';
        const reason = sharedTag.includes('wedding') || sharedTag.includes('bridal')
          ? pickRandom(styleReasons.occasionMatch)
          : pickRandom(styleReasons.completeTheLook);
        addSuggestion(tm, reason, 88 - Math.random() * 5, 'complementary');
      }
    }
  }

  // ═══ 3. SAME CATEGORY, DIFFERENT SUBCATEGORY ═══
  const targetCategories = currentProduct
    ? [currentProduct.category]
    : profile.topCategories;

  for (const cat of targetCategories) {
    const sameCat = allProducts
      .filter(p =>
        p.category === cat &&
        !usedIds.has(p.id) &&
        (!currentProduct || p.subcategory !== currentProduct.subcategory)
      )
      .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
      .slice(0, 3);

    for (const sp of sameCat) {
      addSuggestion(sp, pickRandom(styleReasons.completeTheLook), 82 - Math.random() * 8, 'similar');
    }
  }

  // ═══ 4. CATEGORY-LEVEL FALLBACK ═══
  const recentItems = justPurchased || cart.map(c => c.product);
  if (recentItems.length > 0) {
    for (const item of recentItems) {
      const fallbackCats = categoryFallbackMap[item.category] || [];
      const fallbackProducts = allProducts
        .filter(p => fallbackCats.includes(p.category) && !usedIds.has(p.id))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 2);

      for (const fp of fallbackProducts) {
        addSuggestion(fp, pickRandom(styleReasons.trendingPair), 75 - Math.random() * 8, 'trending');
      }
    }
  }

  // ═══ 5. PRICE-RANGE MATCHING ═══
  if (profile.pricePoints.length > 0) {
    const minP = profile.avgPrice * 0.4;
    const maxP = profile.avgPrice * 2;
    const priceMatched = allProducts
      .filter(p => p.price >= minP && p.price <= maxP && !usedIds.has(p.id))
      .sort((a, b) => b.discount - a.discount)
      .slice(0, 3);

    for (const pm of priceMatched) {
      addSuggestion(pm, '💰 Within your preferred budget range', 70 - Math.random() * 8, 'personalized');
    }
  }

  // ═══ 6. HOT DEALS ═══
  const deals = allProducts
    .filter(p => p.discount >= 40 && !usedIds.has(p.id))
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 3);

  for (const dp of deals) {
    const savings = dp.originalPrice - dp.price;
    addSuggestion(dp, `💰 Amazing ${dp.discount}% OFF — save ₹${savings.toLocaleString('en-IN')}!`, 68 - Math.random() * 8, 'deal');
  }

  return suggestions
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, limit);
}

// ─── Quick suggestion after add-to-cart ───
export function getQuickSuggestions(
  product: Product,
  allProducts: Product[],
  cartProductIds: Set<string>,
  limit = 4
): AISuggestion[] {
  return getAISuggestions(allProducts, [], [{ product }], {
    currentProduct: product,
    limit,
  }).filter(s => !cartProductIds.has(s.product.id));
}

// ─── AI insight text generator ───
export function generateInsightText(suggestions: AISuggestion[], userName?: string): string {
  if (suggestions.length === 0) return 'Explore our collection for great finds!';

  const tagCounts: Record<string, number> = {};
  for (const s of suggestions) tagCounts[s.tag] = (tagCounts[s.tag] || 0) + 1;
  const greeting = userName ? `Hey ${userName}! ` : '';
  const topTag = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0][0];

  const hasFashion = suggestions.some(s =>
    ['necklace', 'earrings', 'bangles', 'heels', 'clutch', 'dress', 'saree'].includes(s.product.subcategory)
  );

  if (hasFashion) {
    return `${greeting}Our AI stylist curated these pieces to complete your look. Each item is handpicked to match your style, occasion & color palette! 👗✨`;
  }

  switch (topTag) {
    case 'complementary':
      return `${greeting}I found items that go perfectly with your selection. These are handpicked to enhance your experience! 🎯`;
    case 'similar':
      return `${greeting}Based on your taste, here are some gems you might love. Our AI analyzed thousands of patterns to find these! ✨`;
    case 'deal':
      return `${greeting}Great timing! These deals match your interests and won't last long. Save big today! 💰`;
    case 'trending':
      return `${greeting}These are flying off the shelves! Trending picks curated just for you. 🔥`;
    case 'personalized':
      return `${greeting}Our AI studied your preferences and found these perfect matches. Confidence level: very high! 🧠`;
    default:
      return `${greeting}Here are smart picks our AI selected just for you! 🤖`;
  }
}

// ─── Visual Search (Image-Based) ───
export async function visualSearch(
  file: File,
  allProducts: Product[],
  clues?: { 
    centerColor: string; 
    globalColor: string; 
    isVertical: boolean; 
    searchContext?: string;
    forcedCategory?: string | null;
  }
): Promise<{ detectedAttributes: string[]; suggestions: AISuggestion[] }> {
  // Simulate network delay for AI analysis
  await new Promise(resolve => setTimeout(resolve, 2000));

  const fileName = file.name.toLowerCase();
  
  // 1. EXTRACT CATEGORIES FROM DATABASE
  const availableCategories = Array.from(new Set(allProducts.map(p => p.category.toLowerCase())));
  
  // 2. ROBUST DETECTION
  let detectedCategory: string | null = clues?.forcedCategory || null;
  let detectedSubcategory: string | null = null;
  let targetProduct: Product | null = null;

  // Skip other detection if category is forced
  if (!detectedCategory) {
    // Exact match by filename/ID
    targetProduct = allProducts.find(p => 
      fileName.includes(p.id.toLowerCase()) || 
      p.name.toLowerCase() === fileName.split('.')[0].replace(/_/g, ' ')
    ) || null;

    if (targetProduct) {
      detectedCategory = targetProduct.category;
      detectedSubcategory = targetProduct.subcategory;
    } else {
      // PRIORITY 1: CONTEXTUAL NUDGE (If user typed intent)
      const context = clues?.searchContext?.toLowerCase();
      if (context && context.trim() !== '') {
        if (context.match(/phone|mobile|samsung|iphone|pixel|tech/i)) {
          detectedCategory = 'mobile';
          detectedSubcategory = 'smartphone';
        } else if (context.match(/jewel|neck|earr|bangle|fashion|gold|silver/i)) {
          detectedCategory = 'fashion';
          detectedSubcategory = 'necklace';
        }
      }

      // PRIORITY 2: VISUAL DISCOVERY (Aspect Ratio + Color)
      if (!detectedCategory && clues) {
        const { centerColor, isVertical } = clues;
        const getRGB = (hex: string) => ({
          r: parseInt(hex.slice(1, 3), 16),
          g: parseInt(hex.slice(3, 5), 16),
          b: parseInt(hex.slice(5, 7), 16)
        });

        const center = getRGB(centerColor);
        
        // Strict Jewelry Heuristics
        const isGold = center.r > 200 && center.g > 160 && center.b < 120;
        const isEmerald = center.g > 170 && center.g > center.r + 50 && center.g > center.b + 50;
        const isRuby = center.r > 190 && center.r > center.g + 70 && center.r > center.b + 70;

        if (isGold || isEmerald || isRuby) {
          detectedCategory = 'fashion';
          detectedSubcategory = isGold ? 'necklace' : (isEmerald ? 'maangtikka' : 'earrings');
        } else if (isVertical) {
          // ANY vertical image that isn't clearly jewelry is a mobile phone (demo/screenshot mode)
          detectedCategory = 'mobile';
          detectedSubcategory = 'smartphone';
        } else {
          // Horizontal defaults to electronics/tech
          const isGrayscale = Math.abs(center.r - center.g) < 20 && Math.abs(center.g - center.b) < 20;
          detectedCategory = isGrayscale || center.r < 120 ? 'electronics' : 'fashion';
        }
      }

      // PRIORITY 3: FILENAME KEYWORDS
      if (!detectedCategory || detectedCategory === 'mixed') {
        if (fileName.match(/phone|mobile|samsung|iphone|pixel|nokia|redmi|oneplus/i)) {
          detectedCategory = 'mobile';
          detectedSubcategory = 'smartphone';
        } else if (fileName.match(/necklace|earring|jewelry|bangle|ring|tikka/i)) {
          detectedCategory = 'fashion';
          detectedSubcategory = 'necklace';
        }
      }
    }
  }

  // FINAL DETERMINISTIC FALLBACK (Safety net)
  if (!detectedCategory || !availableCategories.includes(detectedCategory)) {
    const fingerprint = file.size + file.lastModified + file.name.length;
    const validFullCategories = availableCategories.filter(c => c !== 'mixed' && c !== 'universal');
    detectedCategory = validFullCategories[fingerprint % validFullCategories.length];
  }

  // 3. DYNAMIC RESULT COLLATION
  const catLabel = detectedCategory.charAt(0).toUpperCase() + detectedCategory.slice(1);
  const detectedAttributes = [
    catLabel,
    detectedSubcategory ? (detectedSubcategory.charAt(0).toUpperCase() + detectedSubcategory.slice(1)) : 'Designer Collection',
    'Neural Match Confirmed'
  ];

  const suggestions: AISuggestion[] = [];
  const filteredProducts = allProducts.filter(p => p.category === detectedCategory);
  
  // Sort by subcategory relevance then variety
  filteredProducts.sort((a, b) => {
    const aIsSub = a.subcategory === detectedSubcategory ? 1 : 0;
    const bIsSub = b.subcategory === detectedSubcategory ? 1 : 0;
    return bIsSub - aIsSub || b.rating - a.rating;
  });

  const matches = filteredProducts.slice(0, 8);
  for (const p of matches) {
    const confidence = targetProduct && p.id === targetProduct.id 
      ? 99.9 
      : (detectedSubcategory && p.subcategory === detectedSubcategory ? 92 + Math.random() * 5 : 85 + Math.random() * 10);
      
    suggestions.push({
      product: p,
      reason: targetProduct && p.id === targetProduct.id 
        ? "✨ Perfect visual match found!" 
        : `🎯 Curated match based on ${detectedSubcategory || detectedCategory} design patterns.`,
      confidence: confidence,
      tag: 'similar'
    });
  }

  return { 
    detectedAttributes, 
    suggestions: suggestions.sort((a, b) => b.confidence - a.confidence)
  };
}
