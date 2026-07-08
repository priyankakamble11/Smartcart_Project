import { create } from 'zustand';
import type { User, Product, CartItem, Order, Review, ChatMessage, Language, Address, SellerProfile } from './types';
import { generateProducts, generateReviews } from './data';

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  sellerProfile: SellerProfile | null;
  
  // OTP Flow
  otpSent: boolean;
  currentOtp: string | null;
  emailOtp: string | null;
  mobileOtp: string | null;
  verificationStep: 'email' | 'mobile' | 'completed' | null;
  tempUser: User | null;
  authRedirect: string | null;
  
  // Products
  products: Product[];
  
  // Cart
  cart: CartItem[];
  
  // Orders
  orders: Order[];
  
  // Reviews
  reviews: Record<string, Review[]>;
  
  // Chat
  chatMessages: ChatMessage[];
  chatOpen: boolean;
  
  // Language
  language: Language;
  
  // API Keys
  apiKeys: { key: string; name: string; created: string }[];
  
  // Search
  searchQuery: string;
  
  // Actions
  login: (email: string, password: string, role: 'customer' | 'seller') => boolean;
  signup: (user: Partial<User>) => boolean;
  verifyOtp: (otp: string) => boolean;
  verifyDualOtp: (otp: string, type: 'email' | 'mobile') => boolean;
  sendLoginOtp: (email: string, password: string, role: 'customer' | 'seller') => { success: boolean; error?: string };
  sendSignupOtp: (user: Partial<User>) => { success: boolean; error?: string };
  logout: () => void;
  setLanguage: (lang: Language) => void;
  
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  
  placeOrder: (paymentMethod: string, address: Address) => Order | null;
  cancelOrder: (orderId: string) => void;
  
  addReview: (review: Omit<Review, 'id' | 'createdAt'>) => void;
  getReviews: (productId: string) => Review[];
  
  sendChatMessage: (message: string) => void;
  toggleChat: () => void;
  
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  generateApiKey: (name: string) => string;
  deleteApiKey: (key: string) => void;
  
  setSearchQuery: (query: string) => void;
  
  registerSeller: (profile: Omit<SellerProfile, 'verified' | 'rating' | 'totalSales' | 'createdAt'>) => void;
}

const allProducts = generateProducts();

// Version key — bump this when product data structure changes to force refresh
const DATA_VERSION = 'v5_subcategory';
function checkDataVersion() {
  try {
    const stored = localStorage.getItem('smartcart_dataVersion');
    if (stored !== DATA_VERSION) {
      // Clear ALL stale caches when data shape changes
      localStorage.removeItem('smartcart_products');
      localStorage.removeItem('smartcart_cart');
      localStorage.removeItem('smartcart_orders');
      localStorage.removeItem('smartcart_reviews');
      localStorage.setItem('smartcart_dataVersion', DATA_VERSION);
    }
  } catch (e) {
    console.warn('Data version check failed:', e);
  }
}
checkDataVersion();

// Load persisted state
function loadState<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(`smartcart_${key}`);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key: string, value: unknown) {
  try {
    localStorage.setItem(`smartcart_${key}`, JSON.stringify(value));
  } catch (e) {
    console.warn('Failed to save state:', e);
  }
}

const chatBotResponses: Record<string, string> = {
  'hello': 'Hello! Welcome to SmartCart. How can I help you today? 😊',
  'hi': 'Hi there! How can I assist you with your shopping? 🛒',
  'order': 'You can track your orders from the "Orders" section in your account. Need help with a specific order?',
  'return': 'Our return policy allows returns within 7 days of delivery. Go to Orders > Select Order > Return Order.',
  'payment': 'We accept UPI, Credit/Debit Cards, Net Banking, EMI, Wallets, and Cash on Delivery!',
  'delivery': 'Standard delivery takes 3-7 business days. Express delivery is available for select products.',
  'refund': 'Refunds are processed within 5-7 business days after return pickup is completed.',
  'cancel': 'You can cancel your order before it is shipped. Go to Orders > Select Order > Cancel Order.',
  'seller': 'Want to sell on SmartCart? Register as a seller from the Seller Login page!',
  'discount': 'Check our Today\'s Deals section for the best discounts! We have offers up to 70% OFF.',
  'default': 'Thank you for your query! Our team will get back to you shortly. Meanwhile, you can check our Help Center for common questions. Is there anything else I can help with?',
};

function getBotResponse(message: string): string {
  const lower = message.toLowerCase();
  for (const [key, response] of Object.entries(chatBotResponses)) {
    if (key !== 'default' && lower.includes(key)) return response;
  }
  if (lower.includes('price') || lower.includes('cost')) return 'You can find prices on each product page. We offer competitive pricing with great discounts!';
  if (lower.includes('help')) return 'I\'m here to help! You can ask about orders, payments, returns, delivery, or anything else.';
  if (lower.includes('thank')) return 'You\'re welcome! Happy shopping on SmartCart! 🎉';
  return chatBotResponses['default'];
}

export const useStore = create<AppState>((set, get) => ({
  user: loadState('user', null),
  isAuthenticated: loadState('isAuthenticated', false),
  sellerProfile: loadState('sellerProfile', null),
  otpSent: false,
  currentOtp: null,
  emailOtp: null,
  mobileOtp: null,
  verificationStep: null,
  tempUser: null,
  authRedirect: null,
  products: [...(loadState<Product[]>('sellerProducts', [])), ...allProducts],
  cart: loadState('cart', []),
  orders: loadState('orders', []),
  reviews: loadState('reviews', {}),
  chatMessages: [],
  chatOpen: false,
  language: loadState('language', 'en' as Language),
  apiKeys: loadState('apiKeys', []),
  searchQuery: '',

  login: (email, password, role) => {
    // Demo: check stored users
    const users: User[] = loadState('users', []);
    const found = users.find(u => u.email === email && u.password === password && u.role === role);
    if (found) {
      set({ user: found, isAuthenticated: true });
      saveState('user', found);
      saveState('isAuthenticated', true);
      if (role === 'seller') {
        const profiles: SellerProfile[] = loadState('sellerProfiles', []);
        const sp = profiles.find(p => p.userId === found.id);
        if (sp) {
          set({ sellerProfile: sp });
          saveState('sellerProfile', sp);
        }
      }
      return true;
    }
    // Demo accounts
    if (email === 'demo@smartcart.com' && password === 'demo123') {
      const demoUser: User = {
        id: 'demo-user', name: 'Demo User', email, password, role,
        addresses: [{ id: 'addr-1', name: 'Demo User', phone: '9876543210', street: '123 MG Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400001', isDefault: true }],
        wishlist: [], language: 'en', createdAt: new Date().toISOString(),
      };
      set({ user: demoUser, isAuthenticated: true });
      saveState('user', demoUser);
      saveState('isAuthenticated', true);
      return true;
    }
    return false;
  },

  signup: (userData) => {
    const users: User[] = loadState('users', []);
    if (users.find(u => u.email === userData.email)) return false;
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name || '',
      email: userData.email || '',
      password: userData.password || '',
      role: userData.role || 'customer',
      addresses: [],
      wishlist: [],
      language: 'en',
      createdAt: new Date().toISOString(),
      ...userData,
    };
    users.push(newUser);
    saveState('users', users);
    set({ user: newUser, isAuthenticated: true });
    saveState('user', newUser);
    saveState('isAuthenticated', true);
    return true;
  },

  sendLoginOtp: (email, password, role) => {
    const users: User[] = loadState('users', []);
    const found = users.find(u => u.email === email && u.password === password && u.role === role);
    const isDemo = email === 'demo@smartcart.com' && password === 'demo123';
    
    if (found || isDemo) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const userToAuth = isDemo ? {
        id: 'demo-user', name: 'Demo User', email, password, role,
        addresses: [{ id: 'addr-1', name: 'Demo User', phone: '9876543210', street: '123 MG Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400001', isDefault: true }],
        wishlist: [], language: 'en', createdAt: new Date().toISOString(),
      } : found!;
      
      set({ 
        otpSent: true, 
        emailOtp: otp, 
        verificationStep: 'email', 
        tempUser: userToAuth as User 
      });
      alert(`[DEMO] Email OTP for ${email}: ${otp}`);
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  },

  sendSignupOtp: (userData) => {
    const users: User[] = loadState('users', []);
    if (users.find(u => u.email === userData.email)) {
      return { success: false, error: 'Email already registered' };
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name || '',
      email: userData.email || '',
      password: userData.password || '',
      role: userData.role || 'customer',
      addresses: [],
      wishlist: [],
      language: 'en',
      createdAt: new Date().toISOString(),
      ...userData,
    } as User;
    
    set({ 
      otpSent: true, 
      emailOtp: otp, 
      verificationStep: 'email', 
      tempUser: newUser 
    });
    alert(`[DEMO] Email OTP for ${userData.email}: ${otp}`);
    return { success: true };
  },

  verifyDualOtp: (otp, type) => {
    const { emailOtp, mobileOtp, tempUser } = get();
    
    if (type === 'email' && otp === emailOtp) {
      // If it's a login, we might skip mobile for now OR require it.
      // User said "register... verify mobile and email", so for signup we do both.
      // If tempUser is new (not in users list), it's a signup.
      const users: User[] = loadState('users', []);
      const isSignup = !users.find(u => u.id === tempUser?.id) && tempUser?.id !== 'demo-user';
      
      if (isSignup) {
        const mOtp = Math.floor(100000 + Math.random() * 900000).toString();
        set({ mobileOtp: mOtp, verificationStep: 'mobile' });
        alert(`[DEMO] Mobile OTP for ${tempUser?.phone}: ${mOtp}`);
        return true;
      } else {
        // Login verified via email
        set({ user: tempUser, isAuthenticated: true, otpSent: false, emailOtp: null, mobileOtp: null, verificationStep: 'completed', tempUser: null });
        saveState('user', tempUser);
        saveState('isAuthenticated', true);
        return true;
      }
    }
    
    if (type === 'mobile' && otp === mobileOtp && tempUser) {
      set({ user: tempUser, isAuthenticated: true, otpSent: false, emailOtp: null, mobileOtp: null, verificationStep: 'completed', tempUser: null });
      saveState('user', tempUser);
      saveState('isAuthenticated', true);
      
      const users: User[] = loadState('users', []);
      if (!users.find(u => u.id === tempUser.id)) {
        users.push(tempUser);
        saveState('users', users);
      }
      
      if (tempUser.role === 'seller') {
        const profiles: SellerProfile[] = loadState('sellerProfiles', []);
        const sp = profiles.find(p => p.userId === tempUser.id);
        if (sp) {
          set({ sellerProfile: sp });
          saveState('sellerProfile', sp);
        }
      }
      return true;
    }
    return false;
  },

  verifyOtp: (otp) => {
    // Keeping for backward compatibility if any component still uses it
    return get().verifyDualOtp(otp, 'email');
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, sellerProfile: null });
    saveState('user', null);
    saveState('isAuthenticated', false);
    saveState('sellerProfile', null);
  },

  setLanguage: (lang) => {
    set({ language: lang });
    saveState('language', lang);
  },

  addToCart: (product, qty = 1) => {
    const { cart } = get();
    const existing = cart.find(item => item.product.id === product.id);
    let newCart;
    if (existing) {
      newCart = cart.map(item =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + qty } : item
      );
    } else {
      newCart = [...cart, { product, quantity: qty }];
    }
    set({ cart: newCart });
    saveState('cart', newCart);
  },

  removeFromCart: (productId) => {
    const newCart = get().cart.filter(item => item.product.id !== productId);
    set({ cart: newCart });
    saveState('cart', newCart);
  },

  updateCartQty: (productId, qty) => {
    if (qty <= 0) {
      get().removeFromCart(productId);
      return;
    }
    const newCart = get().cart.map(item =>
      item.product.id === productId ? { ...item, quantity: qty } : item
    );
    set({ cart: newCart });
    saveState('cart', newCart);
  },

  clearCart: () => {
    set({ cart: [] });
    saveState('cart', []);
  },

  addToWishlist: (productId) => {
    const { user } = get();
    if (!user) return;
    const updated = { ...user, wishlist: [...user.wishlist, productId] };
    set({ user: updated });
    saveState('user', updated);
  },

  removeFromWishlist: (productId) => {
    const { user } = get();
    if (!user) return;
    const updated = { ...user, wishlist: user.wishlist.filter(id => id !== productId) };
    set({ user: updated });
    saveState('user', updated);
  },

  placeOrder: (paymentMethod, address) => {
    const { cart, user, orders } = get();
    if (!user || cart.length === 0) return null;
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const order: Order = {
      id: `ORD-${Date.now()}`,
      userId: user.id,
      items: [...cart],
      total,
      status: 'confirmed',
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
      address,
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    };
    const newOrders = [order, ...orders];
    set({ orders: newOrders, cart: [] });
    saveState('orders', newOrders);
    saveState('cart', []);
    return order;
  },

  cancelOrder: (orderId) => {
    const newOrders = get().orders.map(o =>
      o.id === orderId ? { ...o, status: 'cancelled' as const } : o
    );
    set({ orders: newOrders });
    saveState('orders', newOrders);
  },

  addReview: (reviewData) => {
    const { reviews } = get();
    const newReview: Review = {
      ...reviewData,
      id: `review-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const productReviews = [...(reviews[reviewData.productId] || []), newReview];
    const newReviews = { ...reviews, [reviewData.productId]: productReviews };
    set({ reviews: newReviews });
    saveState('reviews', newReviews);
  },

  getReviews: (productId) => {
    const { reviews } = get();
    return reviews[productId] || generateReviews(productId);
  },

  sendChatMessage: (message) => {
    const { chatMessages } = get();
    const userMsg: ChatMessage = { id: `msg-${Date.now()}`, sender: 'user', message, timestamp: new Date().toISOString() };
    const botResponse = getBotResponse(message);
    const botMsg: ChatMessage = { id: `msg-${Date.now() + 1}`, sender: 'bot', message: botResponse, timestamp: new Date().toISOString() };
    set({ chatMessages: [...chatMessages, userMsg, botMsg] });
  },

  toggleChat: () => set(s => ({ chatOpen: !s.chatOpen })),

  addProduct: (productData) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const newProducts = [newProduct, ...get().products];
    set({ products: newProducts });
    // Save only seller-added products
    const custom: Product[] = loadState('sellerProducts', []);
    custom.push(newProduct);
    saveState('sellerProducts', custom);
  },

  updateProduct: (id, updates) => {
    const newProducts = get().products.map(p => p.id === id ? { ...p, ...updates } : p);
    set({ products: newProducts });
  },

  deleteProduct: (id) => {
    const newProducts = get().products.filter(p => p.id !== id);
    set({ products: newProducts });
    const custom: Product[] = loadState('sellerProducts', []);
    saveState('sellerProducts', custom.filter(p => p.id !== id));
  },

  generateApiKey: (name) => {
    const key = `sc_${Array.from({ length: 32 }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]).join('')}`;
    const { apiKeys } = get();
    const newKeys = [...apiKeys, { key, name, created: new Date().toISOString() }];
    set({ apiKeys: newKeys });
    saveState('apiKeys', newKeys);
    return key;
  },

  deleteApiKey: (key) => {
    const newKeys = get().apiKeys.filter(k => k.key !== key);
    set({ apiKeys: newKeys });
    saveState('apiKeys', newKeys);
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  registerSeller: (profile) => {
    const sp: SellerProfile = {
      ...profile,
      verified: true,
      rating: 4.5,
      totalSales: 0,
      createdAt: new Date().toISOString(),
    };
    const profiles: SellerProfile[] = loadState('sellerProfiles', []);
    profiles.push(sp);
    saveState('sellerProfiles', profiles);
    set({ sellerProfile: sp });
    saveState('sellerProfile', sp);
  },
}));
