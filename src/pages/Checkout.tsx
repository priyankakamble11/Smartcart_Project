import { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Building2, Wallet, Banknote, Calendar, CheckCircle2, MapPin, Sparkles, Brain } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import type { Address, Product } from '../lib/types';
import { getAISuggestions } from '../lib/aiEngine';
import { motion, AnimatePresence } from 'framer-motion';

export default function Checkout() {
  const { cart, placeOrder, user, language, products, orders } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [address, setAddress] = useState<Address>(
    user?.addresses[0] || {
      id: 'new', name: '', phone: '', street: '', city: '', state: '', pincode: '', isDefault: true,
    }
  );
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Keep reference to items that were just purchased
  const purchasedItemsRef = useRef<Product[]>([]);

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryFee;

  const paymentMethods = [
    { id: 'upi', label: t('upi', language), icon: <Smartphone size={20} />, desc: 'GPay, PhonePe, Paytm' },
    { id: 'card', label: t('creditCard', language), icon: <CreditCard size={20} />, desc: 'Visa, MasterCard, RuPay' },
    { id: 'netbanking', label: t('netBanking', language), icon: <Building2 size={20} />, desc: 'All major banks' },
    { id: 'wallet', label: t('wallet', language), icon: <Wallet size={20} />, desc: 'Paytm, PhonePe, Amazon Pay' },
    { id: 'emi', label: t('emi', language), icon: <Calendar size={20} />, desc: 'No cost EMI available' },
    { id: 'cod', label: t('cod', language), icon: <Banknote size={20} />, desc: 'Pay when delivered' },
  ];

  const handlePlaceOrder = () => {
    // Save purchased items before cart clears
    purchasedItemsRef.current = cart.map(c => c.product);
    const order = placeOrder(paymentMethod, address);
    if (order) setOrderPlaced(true);
  };

  // AI suggestions after purchase
  const postPurchaseSuggestions = useMemo(() => {
    if (!orderPlaced || purchasedItemsRef.current.length === 0) return [];
    return getAISuggestions(products, orders, [], {
      justPurchased: purchasedItemsRef.current,
      limit: 4,
    });
  }, [orderPlaced, products, orders]);

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-10">
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center bg-white rounded-2xl p-10 shadow-lg mb-8">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }}>
              <CheckCircle2 size={80} className="mx-auto text-green-500 mb-4" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('orderPlaced', language)}</h2>
            <p className="text-gray-500 mb-6">Your order will be delivered in 3-5 business days</p>
            <div className="flex gap-3">
              <button onClick={() => navigate('/orders')} className="flex-1 py-3 bg-gradient-to-r from-[#0f1b2d] to-[#1a2d4a] text-white rounded-xl font-bold">
                {t('trackOrder', language)}
              </button>
              <button onClick={() => navigate('/')} className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold">
                {t('continueShopping', language)}
              </button>
            </div>
          </motion.div>

          {/* 🧠 Post-purchase AI Suggestions */}
          {postPurchaseSuggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl overflow-hidden shadow-lg">
                <div className="p-5 text-white">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Complete Your Experience</h3>
                      <p className="text-xs text-purple-200 flex items-center gap-1">
                        <Brain size={12} /> SmartCart AI analyzed your purchase
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-purple-100 bg-white/10 rounded-lg p-3">
                    Based on what you just bought, our AI found these perfect companions. Customers who made similar purchases loved these items! 🎯
                  </p>
                </div>
                <div className="bg-white p-5">
                  <div className="grid grid-cols-2 gap-3">
                    {postPurchaseSuggestions.map((s, i) => (
                      <motion.div
                        key={s.product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 + i * 0.15 }}
                        className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-purple-200 transition-all group"
                      >
                        <a href={`/product/${s.product.id}`} className="block">
                          <div className="aspect-square overflow-hidden bg-gray-50 relative">
                            <img src={s.product.images[0]} alt={s.product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <span className="absolute top-2 left-2 bg-purple-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Brain size={9} /> {Math.round(s.confidence)}% match
                            </span>
                          </div>
                        </a>
                        <div className="p-3">
                          <h4 className="font-medium text-xs line-clamp-2 text-gray-900 mb-1">{s.product.name}</h4>
                          <p className="text-[10px] text-purple-600 bg-purple-50 rounded px-2 py-1 mb-2 italic">🤖 {s.reason}</p>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-bold">{formatPrice(s.product.price)}</span>
                            <span className="text-[10px] text-green-600 font-bold">{s.product.discount}% off</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                step >= s ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'
              }`}>{s}</div>
              <span className={`mx-2 text-sm font-medium ${step >= s ? 'text-orange-600' : 'text-gray-400'}`}>
                {s === 1 ? t('address', language) : s === 2 ? t('payment', language) : 'Confirm'}
              </span>
              {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-orange-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Address */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-white rounded-xl border p-6">
                  <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><MapPin size={20} /> {t('address', language)}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input value={address.name} onChange={e => setAddress({ ...address, name: e.target.value })} placeholder={t('name', language)} className="px-4 py-3 border rounded-lg text-sm" />
                    <input value={address.phone} onChange={e => setAddress({ ...address, phone: e.target.value })} placeholder={t('phone', language)} className="px-4 py-3 border rounded-lg text-sm" />
                    <input value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} placeholder="Street Address" className="px-4 py-3 border rounded-lg text-sm sm:col-span-2" />
                    <input value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} placeholder="City" className="px-4 py-3 border rounded-lg text-sm" />
                    <input value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} placeholder="State" className="px-4 py-3 border rounded-lg text-sm" />
                    <input value={address.pincode} onChange={e => setAddress({ ...address, pincode: e.target.value })} placeholder="Pincode" className="px-4 py-3 border rounded-lg text-sm" />
                  </div>
                  <button
                    onClick={() => address.name && address.phone && address.street ? setStep(2) : alert('Please fill all fields')}
                    className="mt-6 w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold"
                  >
                    Continue to Payment
                  </button>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-white rounded-xl border p-6">
                  <h2 className="text-lg font-bold mb-4">{t('paymentMethods', language)}</h2>
                  <div className="space-y-3">
                    {paymentMethods.map(pm => (
                      <label key={pm.id} className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition ${
                        paymentMethod === pm.id ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'
                      }`}>
                        <input type="radio" name="payment" value={pm.id} checked={paymentMethod === pm.id} onChange={() => setPaymentMethod(pm.id)} className="accent-orange-500" />
                        <span className="text-orange-500">{pm.icon}</span>
                        <div>
                          <p className="font-medium text-sm">{pm.label}</p>
                          <p className="text-xs text-gray-500">{pm.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                      <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="Enter UPI ID (e.g., name@upi)" className="w-full px-4 py-3 border rounded-lg text-sm" />
                    </div>
                  )}
                  {paymentMethod === 'card' && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-xl space-y-3">
                      <input value={cardNumber} onChange={e => setCardNumber(e.target.value)} placeholder="Card Number" className="w-full px-4 py-3 border rounded-lg text-sm" />
                      <div className="grid grid-cols-2 gap-3">
                        <input value={cardExpiry} onChange={e => setCardExpiry(e.target.value)} placeholder="MM/YY" className="px-4 py-3 border rounded-lg text-sm" />
                        <input value={cardCvv} onChange={e => setCardCvv(e.target.value)} placeholder="CVV" type="password" className="px-4 py-3 border rounded-lg text-sm" />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    <button onClick={() => setStep(1)} className="flex-1 py-3 border-2 rounded-xl font-bold text-gray-700">Back</button>
                    <button
                      onClick={() => paymentMethod ? setStep(3) : alert('Select a payment method')}
                      className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold"
                    >
                      Review Order
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Confirm */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="bg-white rounded-xl border p-6">
                  <h2 className="text-lg font-bold mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-4">
                    {cart.map(item => (
                      <div key={item.product.id} className="flex items-center gap-3">
                        <img src={item.product.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{item.product.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <span className="font-bold text-sm">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span>Delivery to:</span><span className="font-medium">{address.name}, {address.city}</span></div>
                    <div className="flex justify-between"><span>Payment:</span><span className="font-medium capitalize">{paymentMethod}</span></div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button onClick={() => setStep(2)} className="flex-1 py-3 border-2 rounded-xl font-bold text-gray-700">Back</button>
                    <button onClick={handlePlaceOrder} className="flex-1 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-lg">
                      {t('placeOrder', language)} • {formatPrice(total)}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl border p-6 h-fit">
            <h3 className="font-bold mb-4">{t('total', language)}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span>{t('delivery', language)}</span><span className={deliveryFee === 0 ? 'text-green-600' : ''}>{deliveryFee === 0 ? t('free', language) : formatPrice(deliveryFee)}</span></div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg"><span>{t('total', language)}</span><span>{formatPrice(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
