import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import ProductCard from '../components/ProductCard';
import { Zap } from 'lucide-react';

export default function Deals() {
  const { products, language } = useStore();
  const deals = products.filter(p => p.discount >= 30).sort((a, b) => b.discount - a.discount);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-600 to-orange-500 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-3xl font-black flex items-center justify-center gap-2">
            <Zap size={28} /> {t('todaysDeals', language)}
          </h1>
          <p className="text-lg opacity-90 mt-2">Massive discounts on top brands!</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {deals.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
