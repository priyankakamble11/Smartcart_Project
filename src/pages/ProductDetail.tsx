import { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw, ChevronRight, ThumbsUp, Minus, Plus, Sparkles, Brain, Zap, TrendingUp, Layers } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import ProductCard from '../components/ProductCard';
import { getAISuggestions } from '../lib/aiEngine';
import type { AISuggestion } from '../lib/aiEngine';
import { motion, AnimatePresence } from 'framer-motion';

// ═══════════════════════════════════════════════════════
// AI Suggestion Card — editorial style with reason + confidence
// ═══════════════════════════════════════════════════════
function AISuggestionCard({ suggestion, index }: { suggestion: AISuggestion; index: number }) {
  const { addToCart, language } = useStore();
  const { product, reason, confidence, tag } = suggestion;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const tagColors: Record<string, string> = {
    complementary: 'text-amber-600',
    similar: 'text-blue-600',
    trending: 'text-rose-600',
    deal: 'text-emerald-600',
    reorder: 'text-violet-600',
    personalized: 'text-indigo-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.08, type: 'spring', stiffness: 120, damping: 20 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-square rounded-3xl overflow-hidden bg-zinc-100 shadow-inner mb-4 relative">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm">
            <Brain size={11} className="text-purple-600" />
            <span className="text-[11px] font-bold text-purple-700">{Math.round(confidence)}%</span>
          </div>
          {product.discount >= 30 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              {product.discount}% OFF
            </div>
          )}
        </div>
      </Link>

      <div className="space-y-2">
        <div className="uppercase tracking-[2px] text-[10px] font-medium text-purple-600">
          {product.subcategory.replace(/([A-Z])/g, ' $1').toUpperCase()}
        </div>

        <Link to={`/product/${product.id}`}>
          <h4 className="text-lg font-semibold tracking-tight leading-snug text-gray-900 group-hover:text-purple-700 transition line-clamp-2">
            {product.name}
          </h4>
        </Link>

        <p className={`text-xs ${tagColors[tag] || 'text-purple-600'} flex items-center gap-1.5 italic`}>
          <Sparkles size={11} className="shrink-0" />
          {reason}
        </p>

        <div className="flex items-center gap-2">
          <div className="flex text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.reviewCount.toLocaleString()})</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-xl font-semibold text-gray-900">{formatPrice(product.price)}</span>
          {product.discount > 0 && (
            <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}
          className="w-full py-3 mt-1 bg-black text-white rounded-2xl font-medium text-sm active:scale-[0.985] transition hover:bg-gray-800 flex items-center justify-center gap-2"
        >
          <ShoppingCart size={15} />
          {t('addToCart', language)}
        </button>
      </div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════
// Bought Together — compact horizontal card
// ═══════════════════════════════════════════════════════
function BoughtTogetherCard({ suggestion }: { suggestion: AISuggestion }) {
  const { addToCart } = useStore();
  const { product, reason } = suggestion;
  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-purple-200 hover:shadow-md transition group">
      <Link to={`/product/${product.id}`} className="w-20 h-20 rounded-xl overflow-hidden bg-zinc-100 shrink-0">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/product/${product.id}`}>
          <p className="text-sm font-medium text-gray-900 truncate group-hover:text-purple-700 transition">{product.name}</p>
        </Link>
        <p className="text-[10px] text-purple-500 mt-0.5 truncate italic">{reason}</p>
        <div className="flex items-center gap-1 mt-1">
          <div className="flex text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`} />
            ))}
          </div>
        </div>
        <p className="text-base font-semibold mt-1">{formatPrice(product.price)}</p>
      </div>
      <button
        onClick={() => addToCart(product)}
        className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center hover:bg-gray-800 transition shrink-0"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MAIN PRODUCT DETAIL PAGE
// ═══════════════════════════════════════════════════════
export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, language, user, addToWishlist, removeFromWishlist, getReviews, addReview, isAuthenticated, orders, cart } = useStore();
  const product = products.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [quantity, setQuantity] = useState(1);

  // ─── SIMILAR PRODUCTS (same category, same subcategory first, then same category) ───
  const similarProducts = useMemo(() => {
    if (!product) return [];
    // First: exact subcategory match (e.g. other dresses)
    const sameSubcat = products
      .filter(p => p.subcategory === product.subcategory && p.id !== product.id)
      .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
    // Then: same category but different subcategory
    const sameCatDiffSub = products
      .filter(p => p.category === product.category && p.subcategory !== product.subcategory && p.id !== product.id)
      .sort((a, b) => b.rating - a.rating);
    const combined = [...sameSubcat, ...sameCatDiffSub];
    // Dedupe
    const seen = new Set<string>();
    return combined.filter(p => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    }).slice(0, 4);
  }, [products, product]);

  // ─── AI SUGGESTIONS (complementary items — necklace for dress, earrings, heels etc.) ───
  const { aiSuggestions, boughtTogether } = useMemo(() => {
    if (!product) return { aiSuggestions: [], boughtTogether: [] };
    const all = getAISuggestions(products, orders, cart, {
      currentProduct: product,
      limit: 20,
    });
    // AI Suggestions = complementary items (different subcategory) — the outfit-matching magic
    const complementary = all.filter(s =>
      s.tag === 'complementary' &&
      s.product.subcategory !== product.subcategory
    );
    // Split: first 3 as main cards, rest as bought-together compact cards
    return {
      aiSuggestions: complementary.slice(0, 3),
      boughtTogether: complementary.slice(3, 9),
    };
  }, [products, orders, cart, product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🔍</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h2>
          <button onClick={() => navigate('/')} className="mt-4 px-6 py-3 bg-black text-white rounded-2xl font-medium">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const reviews = getReviews(product.id);
  const isWishlisted = user?.wishlist.includes(product.id);

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const handleAddReview = () => {
    if (!user) return;
    addReview({
      productId: product.id,
      userId: user.id,
      userName: user.name,
      rating: reviewRating,
      title: reviewTitle,
      comment: reviewComment,
      helpful: 0,
    });
    setShowReviewForm(false);
    setReviewTitle('');
    setReviewComment('');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-8">
          <span className="hover:text-gray-900 cursor-pointer transition" onClick={() => navigate('/')}>{t('home', language)}</span>
          <ChevronRight size={14} />
          <span className="hover:text-gray-900 cursor-pointer transition" onClick={() => navigate(`/category/${product.category}`)}>{t(product.category, language)}</span>
          <ChevronRight size={14} />
          <span className="text-gray-700 font-medium">{product.name.split(' ').slice(0, 4).join(' ')}...</span>
        </div>

        {/* ═══════════════════════════════════════════
             SECTION 1: PRODUCT HERO
        ═══════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-20">
          {/* IMAGE */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="aspect-square rounded-3xl overflow-hidden bg-zinc-100 shadow-inner">
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition ${i === selectedImage ? 'border-black' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* INFO */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex justify-between items-start">
              <div>
                <div className="uppercase tracking-[2px] text-xs text-purple-600 mb-2 font-medium">
                  {product.subcategory.replace(/([A-Z])/g, ' $1').toUpperCase()}
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tighter leading-none text-gray-900">
                  {product.name}
                </h1>
              </div>
              <button
                onClick={() => isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id)}
                className="mt-2 p-2 hover:bg-gray-100 rounded-full transition"
              >
                <Heart className={`w-7 h-7 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              </button>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <div className="flex text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-6 h-6 ${i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-500">({reviews.length} {t('reviews', language)})</span>
            </div>

            <div className="mt-8 flex items-baseline gap-3">
              <span className="text-4xl sm:text-5xl font-semibold text-gray-900">{formatPrice(product.price)}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-xl text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="text-lg text-green-600 font-bold">{product.discount}% off</span>
                </>
              )}
            </div>
            {product.price >= 3000 && (
              <p className="text-sm text-blue-600 mt-2">EMI from {formatPrice(Math.ceil(product.price / 12))}/month</p>
            )}

            <div className="my-8 border-y border-gray-200 py-8 text-[15px] leading-relaxed text-gray-600">
              {product.description}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex border border-gray-200 rounded-2xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-5 py-4 hover:bg-gray-100 transition">
                  <Minus className="w-4 h-4" />
                </button>
                <div className="px-7 py-4 font-mono tabular-nums border-x border-gray-200 text-center min-w-[60px]">{quantity}</div>
                <button onClick={() => setQuantity(quantity + 1)} className="px-5 py-4 hover:bg-gray-100 transition">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className={`text-sm font-medium ${product.stock < 10 ? 'text-red-500' : 'text-green-600'}`}>
                {product.stock < 10 ? `Only ${product.stock} left!` : 'In Stock'}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => addToCart(product, quantity)}
                className="flex-1 py-4 bg-black text-white rounded-2xl font-medium text-lg active:scale-[0.985] transition hover:bg-gray-800 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                {t('addToCart', language)}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-4 border-2 border-black rounded-2xl font-medium text-lg hover:bg-black hover:text-white transition"
              >
                {t('buyNow', language)}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mt-8">
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-2xl">
                <Truck size={18} className="text-blue-500 shrink-0" />
                <span className="text-xs font-medium">{t('free', language)} {t('delivery', language)}</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-2xl">
                <RotateCcw size={18} className="text-green-500 shrink-0" />
                <span className="text-xs font-medium">7 Day Return</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-2xl">
                <Shield size={18} className="text-purple-500 shrink-0" />
                <span className="text-xs font-medium">1 Year Warranty</span>
              </div>
            </div>

            {/* Seller */}
            <div className="mt-8">
              <div className="uppercase text-xs tracking-widest text-gray-400 mb-1">{t('seller', language).toUpperCase()}</div>
              <div className="font-medium text-gray-900">{product.sellerName}</div>
            </div>
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════
             SECTION 2: AI SUGGESTIONS
             "Buy a dress → necklace, earrings, heels, clutch"
        ═══════════════════════════════════════════ */}
        {aiSuggestions.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-20"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-200">
                    <Sparkles size={18} />
                  </div>
                  <span className="text-purple-600 text-xs font-bold uppercase tracking-[2px]">{t('aiPowered', language)}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
                  {t('aiSuggestions', language)}
                </h3>
                <p className="text-gray-500 mt-1 text-sm">{t('complementaryItems', language)}</p>
              </div>
              <div className="flex items-center gap-2 bg-purple-50 border border-purple-100 px-4 py-2 rounded-full shrink-0">
                <Brain size={14} className="text-purple-600" />
                <span className="text-purple-700 text-xs font-bold tracking-wider">{t('aiMatchingSelection', language)}</span>
              </div>
            </div>

            {/* AI Cards — 3 col grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
              {aiSuggestions.map((s, i) => (
                <AISuggestionCard key={s.product.id} suggestion={s} index={i} />
              ))}
            </div>

            {/* Bought Together — compact row */}
            {boughtTogether.length > 0 && (
              <div className="mt-10 bg-gradient-to-br from-rose-50 via-purple-50 to-indigo-50 rounded-3xl border border-purple-100/60 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap size={16} className="text-amber-600" />
                  <h4 className="font-semibold text-gray-900">{t('boughtTogether', language)}</h4>
                  <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-2 py-0.5 rounded-full ml-1">AI CURATED</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {boughtTogether.map(s => (
                    <BoughtTogetherCard key={s.product.id} suggestion={s} />
                  ))}
                </div>
              </div>
            )}
          </motion.section>
        )}

        {/* ═══════════════════════════════════════════
             SECTION 3: SIMILAR PRODUCTS
             Same category/subcategory items
        ═══════════════════════════════════════════ */}
        {similarProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mb-20"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Layers size={18} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900">{t('similarItems', language)}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">More from {t(product.category, language)}</p>
                </div>
              </div>
              <Link
                to={`/category/${product.category}`}
                className="text-sm text-blue-600 font-medium hover:underline hidden sm:block"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
              {similarProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.section>
        )}

        {/* ═══════════════════════════════════════════
             SECTION 4: SPECIFICATIONS
        ═══════════════════════════════════════════ */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-gray-100">
              <h2 className="text-2xl font-semibold tracking-tight">{t('specifications', language)}</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex px-6 sm:px-8 py-4 hover:bg-gray-50 transition">
                  <span className="w-48 text-gray-400 text-sm shrink-0">{key}</span>
                  <span className="text-gray-900 font-medium text-sm">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
             SECTION 5: REVIEWS
        ═══════════════════════════════════════════ */}
        <section className="mb-16">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold tracking-tight">{t('reviews', language)} ({reviews.length})</h2>
              {isAuthenticated && (
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="px-5 py-2.5 bg-black text-white rounded-2xl text-sm font-medium hover:bg-gray-800 transition"
                >
                  {t('writeReview', language)}
                </button>
              )}
            </div>

            <AnimatePresence>
              {showReviewForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-8 p-6 bg-gray-50 rounded-2xl overflow-hidden"
                >
                  <div className="mb-4">
                    <label className="text-sm font-medium text-gray-700 block mb-2">{t('rating', language)}</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button key={star} onClick={() => setReviewRating(star)}>
                          <Star size={28} className={star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={reviewTitle}
                    onChange={e => setReviewTitle(e.target.value)}
                    placeholder="Review title"
                    className="w-full px-4 py-3 border border-gray-200 rounded-2xl mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10"
                  />
                  <textarea
                    value={reviewComment}
                    onChange={e => setReviewComment(e.target.value)}
                    placeholder="Write your review..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-2xl mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 resize-none"
                  />
                  <div className="flex gap-3">
                    <button onClick={handleAddReview} className="px-6 py-2.5 bg-black text-white rounded-2xl text-sm font-medium hover:bg-gray-800">
                      Submit Review
                    </button>
                    <button onClick={() => setShowReviewForm(false)} className="px-6 py-2.5 border border-gray-200 rounded-2xl text-sm font-medium hover:bg-gray-100">
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-5">
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-5 border border-gray-100 rounded-2xl hover:border-gray-200 transition"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {review.userName[0]}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-900">{review.userName}</p>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} size={12} className={i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} />
                        ))}
                        <span className="text-xs text-gray-400 ml-2">{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <p className="font-medium text-sm mb-1 text-gray-900">{review.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-500 transition">
                      <ThumbsUp size={13} /> Helpful ({review.helpful})
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
