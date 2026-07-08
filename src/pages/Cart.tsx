import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import { getAISuggestions } from '../lib/aiEngine';
import AISuggestionPanel from '../components/AISuggestionPanel';
import { motion } from 'framer-motion';

export default function Cart() {
  const { cart, updateCartQty, removeFromCart, language, isAuthenticated, products, orders, user } = useStore();
  const navigate = useNavigate();

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const originalTotal = cart.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const savings = originalTotal - subtotal;
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;

  // AI suggestions based on cart contents
  const aiSuggestions = useMemo(() => {
    if (cart.length === 0) return [];
    return getAISuggestions(products, orders, cart, { limit: 6 });
  }, [products, orders, cart]);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={80} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add items to your cart to continue shopping</p>
          <Link to="/" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition">
            {t('continueShopping', language)}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{t('cart', language)} ({cart.length} items)</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, i) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl border p-4 flex gap-4"
              >
                <Link to={`/product/${item.product.id}`} className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product.id}`} className="font-medium text-gray-900 hover:text-orange-600 line-clamp-2 text-sm sm:text-base">
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-gray-500 mt-1">{t('seller', language)}: {item.product.sellerName}</p>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-lg font-bold">{formatPrice(item.product.price)}</span>
                    <span className="text-sm text-gray-400 line-through">{formatPrice(item.product.originalPrice)}</span>
                    <span className="text-xs text-green-600 font-semibold">{item.product.discount}% off</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center border rounded-lg">
                      <button onClick={() => updateCartQty(item.product.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition">
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateCartQty(item.product.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 hover:text-red-600 text-sm flex items-center gap-1">
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* 🧠 AI Suggestions in cart */}
            {aiSuggestions.length > 0 && (
              <div className="mt-6">
                <AISuggestionPanel
                  suggestions={aiSuggestions}
                  title="🧠 Add these to your cart?"
                  variant="compact"
                  userName={user?.name}
                />
              </div>
            )}
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Price Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('price', language)} ({cart.length} items)</span>
                  <span>{formatPrice(originalTotal)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>{t('discount', language)}</span>
                  <span>-{formatPrice(savings)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('delivery', language)}</span>
                  <span className={deliveryFee === 0 ? 'text-green-600 font-medium' : ''}>
                    {deliveryFee === 0 ? t('free', language) : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>{t('total', language)}</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <p className="text-green-600 text-sm font-medium mt-3">You will save {formatPrice(savings)} on this order</p>
              <button
                onClick={() => isAuthenticated ? navigate('/checkout') : navigate('/login')}
                className="w-full mt-4 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold hover:from-orange-600 hover:to-amber-600 transition flex items-center justify-center gap-2"
              >
                {t('checkout', language)} <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
