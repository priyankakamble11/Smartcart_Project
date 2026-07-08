import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Package, TrendingUp, DollarSign, Edit2, Trash2, BarChart3 } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import { motion } from 'framer-motion';

export default function SellerDashboard() {
  const { user, products, sellerProfile, language, isAuthenticated, addProduct, deleteProduct } = useStore();
  const navigate = useNavigate();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '', description: '', price: 0, originalPrice: 0, category: 'electronics',
    stock: 10, images: ['https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&w=400'],
  });

  if (!isAuthenticated || user?.role !== 'seller') {
    navigate('/login');
    return null;
  }

  const myProducts = products.filter(p => p.sellerId === user?.id || p.sellerName === sellerProfile?.businessName);
  const totalRevenue = myProducts.reduce((sum, p) => sum + p.price * (p.reviewCount || 1), 0);

  const formatPrice = (price: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const handleAddProduct = () => {
    const discount = newProduct.originalPrice > 0 ? Math.round((1 - newProduct.price / newProduct.originalPrice) * 100) : 0;
    addProduct({
      sellerId: user!.id,
      sellerName: sellerProfile?.businessName || user!.name,
      name: newProduct.name,
      description: newProduct.description,
      price: newProduct.price,
      originalPrice: newProduct.originalPrice,
      discount,
      category: newProduct.category,
      subcategory: newProduct.category,
      images: newProduct.images,
      rating: 4.0,
      reviewCount: 0,
      stock: newProduct.stock,
      tags: [newProduct.category],
      specifications: { Brand: 'Custom', Category: newProduct.category },
      featured: false,
    });
    setShowAddForm(false);
    setNewProduct({ name: '', description: '', price: 0, originalPrice: 0, category: 'electronics', stock: 10, images: ['https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&w=400'] });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('sellerDashboard', language)}</h1>
            <p className="text-sm text-gray-500">{sellerProfile?.businessName || user?.name}</p>
          </div>
          <button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition">
            <Plus size={18} /> {t('addProduct', language)}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: <Package size={24} />, label: t('myProducts', language), value: myProducts.length, color: 'bg-blue-500' },
            { icon: <DollarSign size={24} />, label: 'Revenue', value: formatPrice(totalRevenue), color: 'bg-green-500' },
            { icon: <TrendingUp size={24} />, label: 'Orders', value: Math.floor(totalRevenue / 1000), color: 'bg-purple-500' },
            { icon: <BarChart3 size={24} />, label: t('rating', language), value: sellerProfile?.rating?.toFixed(1) || '4.5', color: 'bg-amber-500' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl border p-4">
              <div className={`w-10 h-10 ${stat.color} text-white rounded-lg flex items-center justify-center mb-3`}>{stat.icon}</div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Add Product Form */}
        {showAddForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-white rounded-xl border p-6 mb-6">
            <h3 className="font-bold text-lg mb-4">{t('addProduct', language)}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} placeholder="Product Name" className="px-4 py-3 border rounded-lg text-sm" />
              <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} className="px-4 py-3 border rounded-lg text-sm">
                {['electronics', 'fashion', 'mobile', 'homeKitchen', 'beauty', 'sports', 'books', 'toys', 'grocery', 'appliances', 'furniture'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <input type="number" value={newProduct.price || ''} onChange={e => setNewProduct({ ...newProduct, price: +e.target.value })} placeholder="Selling Price (₹)" className="px-4 py-3 border rounded-lg text-sm" />
              <input type="number" value={newProduct.originalPrice || ''} onChange={e => setNewProduct({ ...newProduct, originalPrice: +e.target.value })} placeholder="MRP (₹)" className="px-4 py-3 border rounded-lg text-sm" />
              <input type="number" value={newProduct.stock || ''} onChange={e => setNewProduct({ ...newProduct, stock: +e.target.value })} placeholder="Stock Quantity" className="px-4 py-3 border rounded-lg text-sm" />
              <input value={newProduct.images[0]} onChange={e => setNewProduct({ ...newProduct, images: [e.target.value] })} placeholder="Image URL" className="px-4 py-3 border rounded-lg text-sm" />
              <textarea value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} placeholder="Product Description" rows={3} className="px-4 py-3 border rounded-lg text-sm sm:col-span-2" />
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={handleAddProduct} className="px-6 py-2.5 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600">Add Product</button>
              <button onClick={() => setShowAddForm(false)} className="px-6 py-2.5 border rounded-lg font-medium">Cancel</button>
            </div>
          </motion.div>
        )}

        {/* Products list */}
        <div className="bg-white rounded-xl border">
          <div className="p-4 border-b">
            <h3 className="font-bold">{t('myProducts', language)} ({myProducts.length})</h3>
          </div>
          {myProducts.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <Package size={48} className="mx-auto mb-3 opacity-30" />
              <p>No products yet. Add your first product!</p>
            </div>
          ) : (
            <div className="divide-y">
              {myProducts.map(product => (
                <div key={product.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
                  <img src={product.images[0]} alt="" className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.category} • Stock: {product.stock}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatPrice(product.price)}</p>
                    <p className="text-xs text-gray-400">MRP: {formatPrice(product.originalPrice)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 flex items-center justify-center text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 size={16} /></button>
                    <button onClick={() => deleteProduct(product.id)} className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
