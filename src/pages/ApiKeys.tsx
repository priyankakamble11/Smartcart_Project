import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Key, Plus, Copy, Trash2, Check, Shield } from 'lucide-react';
import { useStore } from '../lib/store';
import { t } from '../lib/translations';
import { motion } from 'framer-motion';

export default function ApiKeys() {
  const { apiKeys, generateApiKey, deleteApiKey, language, isAuthenticated } = useStore();
  const navigate = useNavigate();
  const [keyName, setKeyName] = useState('');
  const [copiedKey, setCopiedKey] = useState('');
  const [newKey, setNewKey] = useState('');

  if (!isAuthenticated) { navigate('/login'); return null; }

  const handleGenerate = () => {
    if (!keyName.trim()) return;
    const key = generateApiKey(keyName.trim());
    setNewKey(key);
    setKeyName('');
  };

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('manageApiKeys', language)}</h1>
        <p className="text-gray-500 text-sm mb-6">Generate API keys to integrate SmartCart with your applications</p>

        {/* Generate new key */}
        <div className="bg-white rounded-xl border p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Key size={18} className="text-orange-500" /> {t('generateApiKey', language)}
          </h3>
          <div className="flex gap-3">
            <input
              value={keyName}
              onChange={e => setKeyName(e.target.value)}
              placeholder="API Key Name (e.g., My App)"
              className="flex-1 px-4 py-3 border rounded-lg text-sm focus:ring-2 focus:ring-orange-300 outline-none"
            />
            <button onClick={handleGenerate} className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition">
              <Plus size={18} /> Generate
            </button>
          </div>

          {newKey && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Shield size={16} className="text-green-600" />
                <p className="text-sm font-medium text-green-800">New API Key Generated!</p>
              </div>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-white px-3 py-2 rounded text-xs font-mono border break-all">{newKey}</code>
                <button onClick={() => handleCopy(newKey)} className="shrink-0 px-3 py-2 bg-green-500 text-white rounded text-xs">
                  {copiedKey === newKey ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <p className="text-xs text-green-600 mt-2">Save this key securely. You won't be able to see it again.</p>
            </motion.div>
          )}
        </div>

        {/* API Documentation */}
        <div className="bg-white rounded-xl border p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">API Documentation</h3>
          <div className="space-y-3 text-sm">
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="font-mono text-xs text-gray-500">GET /api/v1/products</p>
              <p className="text-gray-700 mt-1">Fetch all products with pagination and filters</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="font-mono text-xs text-gray-500">GET /api/v1/products/:id</p>
              <p className="text-gray-700 mt-1">Get product details by ID</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="font-mono text-xs text-gray-500">POST /api/v1/orders</p>
              <p className="text-gray-700 mt-1">Create a new order</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="font-mono text-xs text-gray-500">Header: Authorization: Bearer YOUR_API_KEY</p>
              <p className="text-gray-700 mt-1">Include your API key in all requests</p>
            </div>
          </div>
        </div>

        {/* Existing keys */}
        <div className="bg-white rounded-xl border">
          <div className="p-4 border-b">
            <h3 className="font-bold text-gray-900">Your API Keys ({apiKeys.length})</h3>
          </div>
          {apiKeys.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <Key size={48} className="mx-auto mb-3 opacity-30" />
              <p>No API keys yet. Generate your first key above.</p>
            </div>
          ) : (
            <div className="divide-y">
              {apiKeys.map((ak) => (
                <div key={ak.key} className="p-4 flex items-center gap-4">
                  <Key size={18} className="text-gray-400" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{ak.name}</p>
                    <p className="text-xs text-gray-400 font-mono">{ak.key.substring(0, 12)}...{ak.key.substring(ak.key.length - 6)}</p>
                    <p className="text-xs text-gray-400">Created: {new Date(ak.created).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => handleCopy(ak.key)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-blue-500 rounded-lg hover:bg-blue-50">
                    {copiedKey === ak.key ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                  </button>
                  <button onClick={() => deleteApiKey(ak.key)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
