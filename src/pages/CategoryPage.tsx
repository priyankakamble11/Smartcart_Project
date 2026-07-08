import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { id } = useParams();
  const { products, language } = useStore();
  const [sortBy, setSortBy] = useState('relevance');

  const filtered = useMemo(() => {
    const items = products.filter(p => p.category === id);
    switch (sortBy) {
      case 'priceLow': items.sort((a, b) => a.price - b.price); break;
      case 'priceHigh': items.sort((a, b) => b.price - a.price); break;
      case 'rating': items.sort((a, b) => b.rating - a.rating); break;
    }
    return items;
  }, [products, id, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t(id || '', language)}</h1>
            <p className="text-sm text-gray-500">{filtered.length} products</p>
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border rounded-lg px-3 py-2 text-sm bg-white">
            <option value="relevance">{t('popularity', language)}</option>
            <option value="priceLow">{t('priceLowHigh', language)}</option>
            <option value="priceHigh">{t('priceHighLow', language)}</option>
            <option value="rating">{t('rating', language)}</option>
          </select>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">📦</p>
            <p className="text-xl font-bold text-gray-900">{t('noResults', language)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
