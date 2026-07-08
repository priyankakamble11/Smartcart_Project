import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';

export default function Footer() {
  const { language } = useStore();

  return (
    <footer className="bg-[#0f1b2d] text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold mb-4">SmartCart</h3>
            <p className="text-sm text-gray-400">India's smartest AI-powered e-commerce platform. Shop from millions of products with best deals and fastest delivery.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">{t('categories', language)}</h4>
            <div className="space-y-2">
              {['electronics', 'fashion', 'mobile', 'homeKitchen', 'beauty'].map(cat => (
                <Link key={cat} to={`/category/${cat}`} className="block text-sm hover:text-orange-400 transition">{t(cat, language)}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">{t('helpCenter', language)}</h4>
            <div className="space-y-2 text-sm">
              <Link to="/orders" className="block hover:text-orange-400 transition">{t('trackOrder', language)}</Link>
              <Link to="/orders" className="block hover:text-orange-400 transition">{t('returnOrder', language)}</Link>
              <Link to="/seller/login" className="block hover:text-orange-400 transition">{t('sellerLogin', language)}</Link>
              <Link to="/api-keys" className="block hover:text-orange-400 transition">{t('apiKey', language)}</Link>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">{t('paymentMethods', language)}</h4>
            <div className="flex flex-wrap gap-2">
              {['UPI', 'Visa', 'MasterCard', 'RuPay', 'Paytm', 'PhonePe', 'GPay', 'COD'].map(method => (
                <span key={method} className="text-xs bg-white/10 px-2.5 py-1 rounded">{method}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>© 2025 SmartCart. All rights reserved. | Made with ❤️ in India</p>
        </div>
      </div>
    </footer>
  );
}
