import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import type { Product } from '../lib/types';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import { motion } from 'framer-motion';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart, language, user, addToWishlist, removeFromWishlist } = useStore();
  const isWishlisted = user?.wishlist.includes(product.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-orange-200 transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block relative">
        <div className="aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        {product.discount >= 30 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {product.discount}% {t('off', language)}
          </span>
        )}
      </Link>

      <button
        onClick={() => isWishlisted ? removeFromWishlist(product.id) : addToWishlist(product.id)}
        className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition"
      >
        <Heart size={16} className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
      </button>

      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-gray-900 text-sm line-clamp-2 hover:text-orange-600 transition mb-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mb-2">
          <span className="flex items-center gap-0.5 bg-green-600 text-white text-xs px-1.5 py-0.5 rounded font-medium">
            {product.rating} <Star size={10} className="fill-white" />
          </span>
          <span className="text-xs text-gray-400">({product.reviewCount.toLocaleString()})</span>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
          <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          <span className="text-xs text-green-600 font-semibold">{product.discount}% off</span>
        </div>

        <div className="text-xs text-gray-500 mb-3">
          {t('free', language)} {t('delivery', language)}
        </div>

        <button
          onClick={() => addToCart(product)}
          className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-amber-600 transition flex items-center justify-center gap-2"
        >
          <ShoppingCart size={14} />
          {t('addToCart', language)}
        </button>
      </div>
    </motion.div>
  );
}
