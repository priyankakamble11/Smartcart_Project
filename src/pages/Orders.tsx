import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ChevronRight, XCircle } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import { getAISuggestions } from '../lib/aiEngine';
import AISuggestionPanel from '../components/AISuggestionPanel';
import { motion } from 'framer-motion';

export default function Orders() {
  const { orders, cancelOrder, language, isAuthenticated, products, cart, user } = useStore();
  const navigate = useNavigate();

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  // AI suggestions based on order history
  const aiSuggestions = useMemo(() => {
    if (orders.length === 0) return [];
    return getAISuggestions(products, orders, cart, { limit: 6 });
  }, [products, orders, cart]);

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{t('orders', language)}</h1>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package size={80} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
            <button onClick={() => navigate('/')} className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold">
              {t('continueShopping', language)}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl border p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-bold text-gray-900">{order.id}</p>
                    <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {order.items.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img src={item.product.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.product.name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-bold">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t pt-4">
                  <div className="text-sm">
                    <span className="text-gray-500">{t('total', language)}: </span>
                    <span className="font-bold text-lg">{formatPrice(order.total)}</span>
                    <span className="text-xs text-gray-400 ml-2">({order.paymentMethod.toUpperCase()})</span>
                  </div>
                  <div className="flex gap-2">
                    {order.status !== 'cancelled' && order.status !== 'delivered' && (
                      <button onClick={() => cancelOrder(order.id)} className="flex items-center gap-1 px-3 py-1.5 text-red-600 border border-red-200 rounded-lg text-xs hover:bg-red-50">
                        <XCircle size={14} /> {t('cancelOrder', language)}
                      </button>
                    )}
                    <button className="flex items-center gap-1 px-3 py-1.5 text-blue-600 border border-blue-200 rounded-lg text-xs hover:bg-blue-50">
                      {t('trackOrder', language)} <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

                {order.status !== 'cancelled' && (
                  <div className="mt-4">
                    <div className="flex items-center gap-2">
                      {['confirmed', 'shipped', 'delivered'].map((step, idx) => (
                        <div key={step} className="flex items-center flex-1">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            ['confirmed', 'shipped', 'delivered'].indexOf(order.status) >= idx
                              ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                          }`}>{idx + 1}</div>
                          {idx < 2 && <div className={`flex-1 h-0.5 mx-1 ${
                            ['confirmed', 'shipped', 'delivered'].indexOf(order.status) > idx ? 'bg-green-500' : 'bg-gray-200'
                          }`} />}
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Confirmed</span><span>Shipped</span><span>Delivered</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* 🧠 AI Suggestions based on purchase history */}
            {aiSuggestions.length > 0 && (
              <div className="mt-8">
                <AISuggestionPanel
                  suggestions={aiSuggestions}
                  title="🧠 Based on Your Purchases"
                  variant="compact"
                  userName={user?.name}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
