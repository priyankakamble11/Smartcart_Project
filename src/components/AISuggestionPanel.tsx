import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Star, ShoppingCart, X, Brain, ChevronLeft, ChevronRight, Zap, TrendingUp, Tag, RotateCw, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { AISuggestion } from '../lib/aiEngine';
import { generateInsightText } from '../lib/aiEngine';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';

interface AISuggestionPanelProps {
  suggestions: AISuggestion[];
  title?: string;
  variant?: 'full' | 'compact' | 'modal' | 'inline';
  onClose?: () => void;
  userName?: string;
}

const tagConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  complementary: { icon: <Zap size={10} />, color: 'text-amber-700', bg: 'bg-amber-100' },
  similar: { icon: <TrendingUp size={10} />, color: 'text-blue-700', bg: 'bg-blue-100' },
  trending: { icon: <TrendingUp size={10} />, color: 'text-rose-700', bg: 'bg-rose-100' },
  deal: { icon: <Tag size={10} />, color: 'text-green-700', bg: 'bg-green-100' },
  reorder: { icon: <RotateCw size={10} />, color: 'text-purple-700', bg: 'bg-purple-100' },
  personalized: { icon: <User size={10} />, color: 'text-indigo-700', bg: 'bg-indigo-100' },
};

const tagLabels: Record<string, string> = {
  complementary: 'Goes Well',
  similar: 'Similar',
  trending: 'Trending',
  deal: 'Hot Deal',
  reorder: 'Buy Again',
  personalized: 'For You',
};

function TypingText({ text, speed = 20 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(interval);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      {!done && <span className="inline-block w-0.5 h-4 bg-purple-500 ml-0.5 animate-pulse align-middle" />}
    </span>
  );
}

function ThinkingDots() {
  return (
    <div className="flex items-center gap-1.5">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-purple-400"
          animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

function SuggestionCard({ suggestion, index }: { suggestion: AISuggestion; index: number }) {
  const { addToCart, language } = useStore();
  const { product, reason, confidence, tag } = suggestion;
  const tc = tagConfig[tag] || tagConfig.personalized;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.6 + index * 0.12, type: 'spring', stiffness: 200 }}
      className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-purple-200 transition-all duration-300 group flex flex-col"
    >
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block relative">
        <div className="aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        {/* AI confidence badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1">
          <span className={`flex items-center gap-0.5 ${tc.bg} ${tc.color} text-[10px] font-bold px-1.5 py-0.5 rounded-full`}>
            {tc.icon} {tagLabels[tag]}
          </span>
        </div>
        <div className="absolute top-2 right-2">
          <span className="flex items-center gap-0.5 bg-purple-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            <Brain size={9} /> {Math.round(confidence)}%
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <Link to={`/product/${product.id}`}>
          <h4 className="font-medium text-gray-900 text-xs line-clamp-2 hover:text-purple-600 transition leading-snug mb-1.5">
            {product.name}
          </h4>
        </Link>

        {/* AI Reason */}
        <p className="text-[10px] text-purple-600 bg-purple-50 rounded-md px-2 py-1 mb-2 leading-relaxed italic">
          🤖 {reason}
        </p>

        <div className="flex items-center gap-1 mb-1.5">
          <span className="flex items-center gap-0.5 bg-green-600 text-white text-[10px] px-1 py-0.5 rounded font-medium">
            {product.rating} <Star size={8} className="fill-white" />
          </span>
          <span className="text-[10px] text-gray-400">({product.reviewCount.toLocaleString()})</span>
        </div>

        <div className="flex items-baseline gap-1.5 mb-2 mt-auto">
          <span className="text-sm font-bold text-gray-900">{formatPrice(product.price)}</span>
          <span className="text-[10px] text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          <span className="text-[10px] text-green-600 font-bold">{product.discount}%</span>
        </div>

        <button
          onClick={(e) => { e.preventDefault(); addToCart(product); }}
          className="w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg text-xs font-medium hover:from-purple-700 hover:to-indigo-700 transition flex items-center justify-center gap-1.5"
        >
          <ShoppingCart size={12} />
          {t('addToCart', language)}
        </button>
      </div>
    </motion.div>
  );
}

export default function AISuggestionPanel({ suggestions, title, variant = 'full', onClose, userName }: AISuggestionPanelProps) {
  const { language } = useStore();
  const [isThinking, setIsThinking] = useState(true);
  const [showCards, setShowCards] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setIsThinking(false), 1500);
    const t2 = setTimeout(() => setShowCards(true), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const insightText = generateInsightText(suggestions, userName);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
    }
  };

  if (suggestions.length === 0) return null;

  // ─── Modal variant (post add-to-cart popup) ───
  if (variant === 'modal') {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="relative bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full sm:max-w-2xl max-h-[85vh] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-5 text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white rounded-full" />
              </div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{title || 'SmartCart AI Suggests'}</h3>
                    <div className="flex items-center gap-2 text-xs text-purple-200">
                      <Brain size={12} />
                      {isThinking ? <ThinkingDots /> : <span>Analyzed your preferences</span>}
                    </div>
                  </div>
                </div>
                <button onClick={onClose} className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* AI Insight */}
            <div className="px-5 pt-4 pb-2">
              <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 rounded-xl p-3">
                <p className="text-sm text-purple-800 leading-relaxed">
                  {isThinking ? <ThinkingDots /> : <TypingText text={insightText} speed={15} />}
                </p>
              </div>
            </div>

            {/* Cards */}
            <div className="p-5 overflow-y-auto max-h-[50vh]">
              {showCards && (
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                  {suggestions.slice(0, 4).map((s, i) => (
                    <SuggestionCard key={s.product.id} suggestion={s} index={i} />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // ─── Compact variant (inline in cart / order confirmation) ───
  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 rounded-2xl border border-purple-100 overflow-hidden"
      >
        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles size={16} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{title || `🧠 ${t('recommended', language)}`}</h3>
              <p className="text-[10px] text-purple-500 flex items-center gap-1">
                <Brain size={10} /> AI Powered Suggestions
              </p>
            </div>
          </div>

          <div className="bg-white/60 rounded-lg p-2.5 mb-3">
            <p className="text-xs text-purple-700 leading-relaxed">
              {isThinking ? <ThinkingDots /> : <TypingText text={insightText} speed={12} />}
            </p>
          </div>

          <div className="relative">
            <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
              {showCards && suggestions.map((s, i) => (
                <div key={s.product.id} className="w-[160px] shrink-0 snap-start">
                  <SuggestionCard suggestion={s} index={i} />
                </div>
              ))}
            </div>
            {suggestions.length > 2 && (
              <>
                <button onClick={() => scroll('left')} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-7 h-7 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 hover:text-purple-600 z-10">
                  <ChevronLeft size={14} />
                </button>
                <button onClick={() => scroll('right')} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-7 h-7 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 hover:text-purple-600 z-10">
                  <ChevronRight size={14} />
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  // ─── Inline variant (smaller, for product detail page) ───
  if (variant === 'inline') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-purple-100 overflow-hidden shadow-sm"
      >
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 flex items-center gap-2 text-white">
          <Sparkles size={16} />
          <span className="font-bold text-sm">{title || 'AI Recommends'}</span>
          <span className="ml-auto text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Powered by SmartCart AI</span>
        </div>
        <div className="p-4">
          <div className="bg-purple-50 rounded-lg p-2.5 mb-4">
            <p className="text-xs text-purple-700">
              {isThinking ? <ThinkingDots /> : <TypingText text={insightText} speed={15} />}
            </p>
          </div>
          {showCards && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {suggestions.slice(0, 4).map((s, i) => (
                <SuggestionCard key={s.product.id} suggestion={s} index={i} />
              ))}
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  // ─── Full variant (homepage section) ───
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl overflow-hidden shadow-lg">
        {/* Header */}
        <div className="p-5 sm:p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-20 w-32 h-32 bg-white rounded-full translate-y-1/2" />
          </div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Sparkles size={20} />
              </div>
              <div>
                <h2 className="text-xl font-black flex items-center gap-2">
                  {title || `✨ ${t('recommended', language)}`}
                </h2>
                <p className="text-xs text-purple-200 flex items-center gap-1">
                  <Brain size={12} /> SmartCart AI • Personalized for you
                </p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 max-w-2xl">
              <p className="text-sm leading-relaxed text-purple-100">
                {isThinking ? <ThinkingDots /> : <TypingText text={insightText} speed={12} />}
              </p>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="bg-white/95 backdrop-blur-sm p-5 sm:p-6">
          {showCards && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {suggestions.map((s, i) => (
                <SuggestionCard key={s.product.id} suggestion={s} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
