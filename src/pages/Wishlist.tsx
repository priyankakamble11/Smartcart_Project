import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { user, products, language, isAuthenticated } = useStore();
  const navigate = useNavigate();

  if (!isAuthenticated) { navigate('/login'); return null; }

  const wishlistProducts = products.filter(p => user?.wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{t('wishlist', language)}</h1>
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={80} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6">Save items you love to your wishlist</p>
            <button onClick={() => navigate('/')} className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold">
              {t('continueShopping', language)}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {wishlistProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
