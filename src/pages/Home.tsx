import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Zap, TrendingUp, Award, Sparkles } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import { banners, categories } from '../lib/data';
import ProductCard from '../components/ProductCard';
import AISuggestionPanel from '../components/AISuggestionPanel';
import { getAISuggestions } from '../lib/aiEngine';
import { motion } from 'framer-motion';

export default function Home() {
  const { products, language, orders, cart, user } = useStore();
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const todaysDeals = products.filter(p => p.discount >= 40).slice(0, 8);
  const trending = products.filter(p => p.rating >= 4.0).slice(0, 8);
  const bestOffers = products.filter(p => p.discount >= 50).slice(0, 8);

  // AI personalized recommendations based on purchase/cart history
  const aiSuggestions = useMemo(() => {
    return getAISuggestions(products, orders, cart, { limit: 8 });
  }, [products, orders, cart]);

  const hasPurchaseHistory = orders.length > 0 || cart.length > 0;

  const prevBanner = () => setCurrentBanner(prev => (prev - 1 + banners.length) % banners.length);
  const nextBanner = () => setCurrentBanner(prev => (prev + 1) % banners.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner Carousel */}
      <section className="relative overflow-hidden">
        <div className="relative h-[200px] sm:h-[300px] md:h-[400px]">
          {banners.map((banner, i) => (
            <motion.div
              key={banner.id}
              initial={false}
              animate={{ opacity: i === currentBanner ? 1 : 0, scale: i === currentBanner ? 1 : 1.05 }}
              transition={{ duration: 0.7 }}
              className={`absolute inset-0 bg-gradient-to-r ${banner.bgColor}`}
            >
              <div className="absolute inset-0">
                <img src={banner.image} alt={banner.title} className="w-full h-full object-cover opacity-40" />
              </div>
              <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
                <div className="text-white">
                  <motion.h1
                    key={`title-${i}-${currentBanner}`}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: i === currentBanner ? 0 : 30, opacity: i === currentBanner ? 1 : 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl sm:text-5xl md:text-6xl font-black mb-3"
                  >
                    {banner.title}
                  </motion.h1>
                  <motion.p
                    key={`sub-${i}-${currentBanner}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: i === currentBanner ? 0 : 20, opacity: i === currentBanner ? 1 : 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg sm:text-2xl mb-6 opacity-90"
                  >
                    {banner.subtitle}
                  </motion.p>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: i === currentBanner ? 0 : 20, opacity: i === currentBanner ? 1 : 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Link
                      to={banner.link}
                      className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-orange-100 transition text-sm sm:text-base"
                    >
                      Shop Now →
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <button onClick={prevBanner} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextBanner} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition">
          <ChevronRight size={24} />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentBanner(i)}
              className={`w-2.5 h-2.5 rounded-full transition ${i === currentBanner ? 'bg-white w-8' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Offer strips */}
      <section className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 py-3">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-4 sm:gap-8 text-white text-xs sm:text-sm font-medium overflow-x-auto">
            <span className="flex items-center gap-1 whitespace-nowrap"><Zap size={16} /> FLASH SALE LIVE</span>
            <span className="hidden sm:inline">|</span>
            <span className="whitespace-nowrap">🎁 Buy 2 Get 1 FREE</span>
            <span className="hidden sm:inline">|</span>
            <span className="whitespace-nowrap">🚚 FREE Delivery on ₹499+</span>
            <span className="hidden sm:inline">|</span>
            <span className="whitespace-nowrap">💳 No Cost EMI Available</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Sparkles size={20} className="text-orange-500" />
            {t('categories', language)}
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11 gap-3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/category/${cat.id}`}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white hover:shadow-lg transition group"
                >
                  <div className={`w-14 h-14 ${cat.color} rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition shadow-lg`}>
                    {cat.icon}
                  </div>
                  <span className="text-xs font-medium text-gray-700 text-center">{t(cat.name, language)}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 🧠 AI Personalized Recommendations (shown if user has history) */}
        {hasPurchaseHistory && aiSuggestions.length > 0 && (
          <AISuggestionPanel
            suggestions={aiSuggestions}
            title={`✨ ${t('recommended', language)}`}
            variant="full"
            userName={user?.name}
          />
        )}

        {/* Today's Deals */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Zap size={20} className="text-red-500" />
              {t('todaysDeals', language)}
            </h2>
            <Link to="/deals" className="text-sm text-orange-600 font-medium hover:underline">View All →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {todaysDeals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>

        {/* Best Offers Banner */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-black mb-2">🎉 {t('bestOffers', language)}</h2>
              <p className="text-lg opacity-90 mb-4">Up to 70% OFF on premium brands! Limited time offer.</p>
              <Link to="/deals" className="inline-block bg-white text-purple-600 px-6 py-2.5 rounded-full font-bold hover:bg-purple-50 transition">
                Explore Deals
              </Link>
            </div>
          </div>
        </section>

        {/* Trending */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-500" />
              {t('trending', language)}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {trending.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>

        {/* Deal strip */}
        <section className="mb-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl p-6 text-white">
            <p className="text-4xl font-black">50%</p>
            <p className="text-lg font-bold">OFF on Electronics</p>
            <p className="text-sm opacity-80 mt-1">Use code: SMART50</p>
          </div>
          <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl p-6 text-white">
            <p className="text-4xl font-black">₹199</p>
            <p className="text-lg font-bold">Fashion Starting</p>
            <p className="text-sm opacity-80 mt-1">Trending styles for all</p>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-6 text-white">
            <p className="text-4xl font-black">70%</p>
            <p className="text-lg font-bold">Mega Clearance</p>
            <p className="text-sm opacity-80 mt-1">Limited stock available!</p>
          </div>
        </section>

        {/* Best Offers */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Award size={20} className="text-amber-500" />
              {t('bestOffers', language)}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {bestOffers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </section>

        {/* AI Recommendations (for users without history - general) */}
        {!hasPurchaseHistory && (
          <AISuggestionPanel
            suggestions={getAISuggestions(products, [], [], { limit: 8 })}
            title={`✨ ${t('recommended', language)}`}
            variant="full"
          />
        )}
      </div>
    </div>
  );
}
