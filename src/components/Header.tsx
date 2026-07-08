import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Mic, MicOff, Heart, Package, Menu, X, Globe, ChevronDown, LogOut, Store, Key, Camera } from 'lucide-react';
import { useStore } from '../lib/store';
import { t, languageNames } from '../lib/translations';
import type { Language } from '../lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import VisualSearchModal from './VisualSearchModal';

export default function Header() {
  const { user, isAuthenticated, cart, language, setLanguage, logout, setSearchQuery, searchQuery } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [visualSearchFile, setVisualSearchFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const langRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    navigate(`/search?q=${encodeURIComponent(localSearch)}`);
  };

  const startVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search is not supported in this browser. Try Chrome.');
      return;
    }
    const SpeechRecognition = (window as Window & { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition || 
                             (window as Window & { SpeechRecognition?: any; webkitSpeechRecognition?: any }).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : language === 'es' ? 'es-ES' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: { results: { [key: number]: { [key: number]: { transcript: string } } } }) => {
      const transcript = event.results[0][0].transcript;
      setLocalSearch(transcript);
      setSearchQuery(transcript);
      navigate(`/search?q=${encodeURIComponent(transcript)}`);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.start();
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#0f1b2d] to-[#1a2d4a] text-white">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-4">
          {/* Mobile menu */}
          <button className="lg:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src="/logo.png" alt="SmartCart" className="w-8 h-8 rounded" />
            <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent hidden sm:block">
              SmartCart
            </span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
            <div className="flex items-center bg-white rounded-lg overflow-hidden">
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder={t('search', language)}
                className="flex-1 px-4 py-2.5 text-gray-900 text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2.5 text-gray-400 hover:text-orange-500 transition-colors border-r border-gray-100"
                title="Search by image"
              >
                <Camera size={18} />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setVisualSearchFile(file);
                }}
              />
              <button
                type="button"
                onClick={startVoiceSearch}
                className={`px-3 py-2.5 transition-colors ${isListening ? 'bg-red-500 text-white' : 'text-gray-500 hover:text-orange-500'}`}
              >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
              <button type="submit" className="bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-white hover:from-orange-600 hover:to-amber-600 transition">
                <Search size={18} />
              </button>
            </div>
            {isListening && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-orange-300 mt-1"
              >
                🎤 {t('listening', language)}
              </motion.p>
            )}
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-1 sm:gap-3">
            {/* Language */}
            <div ref={langRef} className="relative">
              <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-white/10 transition text-sm">
                <Globe size={16} />
                <span className="hidden md:inline">{languageNames[language]}</span>
                <ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-xl border py-2 min-w-[160px] z-50"
                  >
                    {(Object.keys(languageNames) as Language[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => { setLanguage(lang); setLangOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-orange-50 transition ${
                          language === lang ? 'text-orange-600 font-semibold bg-orange-50' : 'text-gray-700'
                        }`}
                      >
                        {languageNames[lang]}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User */}
            <div ref={userRef} className="relative">
              {isAuthenticated ? (
                <>
                  <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-white/10 transition text-sm">
                    <User size={16} />
                    <span className="hidden md:inline max-w-[80px] truncate">{user?.name || 'Account'}</span>
                    <ChevronDown size={14} />
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-xl border py-2 min-w-[200px] z-50"
                      >
                        <div className="px-4 py-2 border-b">
                          <p className="font-semibold text-gray-900">{user?.name}</p>
                          <p className="text-xs text-gray-500">{user?.email}</p>
                        </div>
                        <Link to="/orders" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50">
                          <Package size={16} /> {t('orders', language)}
                        </Link>
                        <Link to="/wishlist" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50">
                          <Heart size={16} /> {t('wishlist', language)}
                        </Link>
                        {user?.role === 'seller' && (
                          <Link to="/seller" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50">
                            <Store size={16} /> {t('sellerDashboard', language)}
                          </Link>
                        )}
                        <Link to="/api-keys" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-orange-50">
                          <Key size={16} /> {t('apiKey', language)}
                        </Link>
                        <button onClick={() => { logout(); setUserMenuOpen(false); navigate('/'); }} className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full">
                          <LogOut size={16} /> {t('logout', language)}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link to="/login" className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-white/10 transition text-sm">
                  <User size={16} />
                  <span className="hidden md:inline">{t('login', language)}</span>
                </Link>
              )}
            </div>

            {/* Cart */}
            <Link to="/cart" className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-white/10 transition relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
              <span className="hidden md:inline text-sm">{t('cart', language)}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category bar */}
      <nav className="bg-[#1a2d4a] text-white text-sm hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto">
          <Link to="/" className="px-3 py-2 hover:bg-white/10 rounded transition whitespace-nowrap font-medium">{t('home', language)}</Link>
          <Link to="/deals" className="px-3 py-2 hover:bg-white/10 rounded transition whitespace-nowrap text-orange-300 font-medium">🔥 {t('todaysDeals', language)}</Link>
          {['electronics', 'fashion', 'mobile', 'homeKitchen', 'beauty', 'sports', 'books', 'grocery'].map(cat => (
            <Link key={cat} to={`/category/${cat}`} className="px-3 py-2 hover:bg-white/10 rounded transition whitespace-nowrap">
              {t(cat, language)}
            </Link>
          ))}
          <Link to="/seller/login" className="px-3 py-2 hover:bg-white/10 rounded transition whitespace-nowrap ml-auto text-yellow-300">
            <Store size={14} className="inline mr-1" />{t('seller', language)}
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {visualSearchFile && (
          <VisualSearchModal file={visualSearchFile} onClose={() => setVisualSearchFile(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setMenuOpen(false)} />
            <div className="relative w-72 h-full bg-white shadow-2xl overflow-y-auto">
              <div className="bg-gradient-to-r from-[#0f1b2d] to-[#1a2d4a] p-4 text-white">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold">SmartCart</span>
                  <button onClick={() => setMenuOpen(false)}><X size={20} /></button>
                </div>
                {isAuthenticated ? (
                  <p className="text-sm">Hello, {user?.name} 👋</p>
                ) : (
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="text-sm text-orange-300">{t('login', language)} / {t('signup', language)}</Link>
                )}
              </div>
              <div className="p-2">
                <Link to="/" onClick={() => setMenuOpen(false)} className="block px-4 py-3 hover:bg-gray-50 rounded">{t('home', language)}</Link>
                <Link to="/deals" onClick={() => setMenuOpen(false)} className="block px-4 py-3 hover:bg-gray-50 rounded text-orange-600">🔥 {t('todaysDeals', language)}</Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)} className="block px-4 py-3 hover:bg-gray-50 rounded">{t('orders', language)}</Link>
                <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="block px-4 py-3 hover:bg-gray-50 rounded">{t('wishlist', language)}</Link>
                <div className="border-t my-2" />
                <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase">{t('categories', language)}</p>
                {['electronics', 'fashion', 'mobile', 'homeKitchen', 'beauty', 'sports', 'books', 'toys', 'grocery'].map(cat => (
                  <Link key={cat} to={`/category/${cat}`} onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 hover:bg-gray-50 rounded text-sm">
                    {t(cat, language)}
                  </Link>
                ))}
                <div className="border-t my-2" />
                <Link to="/seller/login" onClick={() => setMenuOpen(false)} className="block px-4 py-3 hover:bg-gray-50 rounded text-yellow-600">{t('sellerLogin', language)}</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
