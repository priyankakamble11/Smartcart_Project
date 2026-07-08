import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products, language } = useStore();
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let filtered = products.filter(p => {
      const q = query.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(tag => tag.toLowerCase().includes(q)) ||
        p.sellerName.toLowerCase().includes(q)
      );
    });

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1] && p.rating >= minRating);

    switch (sortBy) {
      case 'priceLow': filtered.sort((a, b) => a.price - b.price); break;
      case 'priceHigh': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'newest': filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    }

    return filtered;
  }, [products, query, sortBy, priceRange, minRating]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Results for "{query}"</h1>
            <p className="text-sm text-gray-500">{results.length} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-1 px-3 py-2 border rounded-lg text-sm">
              <SlidersHorizontal size={16} /> {t('filters', language)}
            </button>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border rounded-lg px-3 py-2 text-sm bg-white">
              <option value="relevance">{t('sortBy', language)}: Relevance</option>
              <option value="priceLow">{t('priceLowHigh', language)}</option>
              <option value="priceHigh">{t('priceHighLow', language)}</option>
              <option value="rating">{t('rating', language)}</option>
              <option value="newest">{t('newest', language)}</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filters sidebar */}
          <AnimatePresence>
            {(showFilters || true) && (
              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${showFilters ? 'fixed inset-0 z-50 lg:relative lg:inset-auto' : 'hidden lg:block'} w-64 shrink-0`}
              >
                {showFilters && <div className="fixed inset-0 bg-black/50 lg:hidden" onClick={() => setShowFilters(false)} />}
                <div className={`${showFilters ? 'fixed left-0 top-0 h-full z-50 lg:relative' : ''} w-64 bg-white rounded-xl border p-4 space-y-6 overflow-y-auto`}>
                  <div className="flex items-center justify-between lg:hidden">
                    <h3 className="font-bold">{t('filters', language)}</h3>
                    <button onClick={() => setShowFilters(false)}><X size={20} /></button>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-3">{t('price', language)}</h4>
                    <div className="space-y-2">
                      {[[0, 500], [500, 2000], [2000, 10000], [10000, 50000], [50000, 200000]].map(([min, max]) => (
                        <label key={`${min}-${max}`} className="flex items-center gap-2 text-sm">
                          <input type="radio" name="price" checked={priceRange[0] === min && priceRange[1] === max} onChange={() => setPriceRange([min, max])} className="accent-orange-500" />
                          ₹{min.toLocaleString()} - ₹{max.toLocaleString()}
                        </label>
                      ))}
                      <label className="flex items-center gap-2 text-sm">
                        <input type="radio" name="price" checked={priceRange[0] === 0 && priceRange[1] === 200000} onChange={() => setPriceRange([0, 200000])} className="accent-orange-500" />
                        All Prices
                      </label>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-3">{t('rating', language)}</h4>
                    <div className="space-y-2">
                      {[4, 3, 2, 1, 0].map(r => (
                        <label key={r} className="flex items-center gap-2 text-sm">
                          <input type="radio" name="rating" checked={minRating === r} onChange={() => setMinRating(r)} className="accent-orange-500" />
                          {r > 0 ? `${r}★ & above` : 'All'}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex-1">
            {results.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-6xl mb-4">🔍</p>
                <p className="text-xl font-bold text-gray-900 mb-2">{t('noResults', language)}</p>
                <p className="text-gray-500">Try searching with different keywords</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {results.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
