export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'seller' | 'admin';
  avatar?: string;
  phone?: string;
  addresses: Address[];
  wishlist: string[];
  language: string;
  createdAt: string;
}

export interface SellerProfile {
  userId: string;
  businessName: string;
  businessId: string;
  gstin?: string;
  description: string;
  verified: boolean;
  rating: number;
  totalSales: number;
  createdAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  category: string;
  subcategory: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  tags: string[];
  specifications: Record<string, string>;
  featured: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  images?: string[];
  helpful: number;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  address: Address;
  createdAt: string;
  estimatedDelivery: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  message: string;
  timestamp: string;
}

export type Language = 'en' | 'hi' | 'es' | 'fr' | 'de' | 'ja' | 'zh' | 'ar' | 'pt' | 'bn';

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  bgColor: string;
  link: string;
}
