import type { Product, Review, Banner } from './types';

export const banners: Banner[] = [
  { id: '1', title: '🔥 MEGA SALE', subtitle: 'Up to 70% OFF on Electronics!', image: '/images/banner1.jpg', bgColor: 'from-orange-600 to-red-600', link: '/category/electronics' },
  { id: '2', title: '👗 FASHION FEST', subtitle: 'Buy 2 Get 1 FREE on all Fashion', image: '/images/banner2.jpg', bgColor: 'from-pink-600 to-purple-600', link: '/category/fashion' },
  { id: '3', title: '📱 SMARTPHONE DEALS', subtitle: 'Exchange offers up to ₹15,000', image: '/images/banner3.jpg', bgColor: 'from-blue-600 to-cyan-600', link: '/category/mobile' },
  { id: '4', title: '🏠 HOME MAKEOVER', subtitle: 'Flat 50% OFF on Home & Kitchen', image: '/images/banner4.jpg', bgColor: 'from-emerald-600 to-teal-600', link: '/category/homeKitchen' },
];

export const categories = [
  { id: 'electronics', name: 'electronics', icon: '💻', color: 'bg-blue-500' },
  { id: 'fashion', name: 'fashion', icon: '👗', color: 'bg-pink-500' },
  { id: 'mobile', name: 'mobile', icon: '📱', color: 'bg-purple-500' },
  { id: 'homeKitchen', name: 'homeKitchen', icon: '🏠', color: 'bg-green-500' },
  { id: 'beauty', name: 'beauty', icon: '💄', color: 'bg-rose-500' },
  { id: 'sports', name: 'sports', icon: '⚽', color: 'bg-orange-500' },
  { id: 'books', name: 'books', icon: '📚', color: 'bg-amber-500' },
  { id: 'toys', name: 'toys', icon: '🧸', color: 'bg-yellow-500' },
  { id: 'grocery', name: 'grocery', icon: '🛒', color: 'bg-lime-500' },
  { id: 'appliances', name: 'appliances', icon: '🔌', color: 'bg-indigo-500' },
  { id: 'furniture', name: 'furniture', icon: '🪑', color: 'bg-teal-500' },
];

const productImages: Record<string, string[]> = {
  electronics: [
    'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&w=400',
    'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg?auto=compress&w=400',
  ],
  fashion: [
    'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/322207/pexels-photo-322207.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/2442893/pexels-photo-2442893.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1038000/pexels-photo-1038000.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1191536/pexels-photo-1191536.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1078958/pexels-photo-1078958.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&w=400',
  ],
  mobile: [
    'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&w=400',
  ],
  homeKitchen: [
    'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/6489117/pexels-photo-6489117.jpeg?auto=compress&w=400',
  ],
  beauty: [
    'https://images.pexels.com/photos/2587370/pexels-photo-2587370.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&w=400',
  ],
  sports: [
    'https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&w=400',
  ],
  books: [
    'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/256431/pexels-photo-256431.jpeg?auto=compress&w=400',
  ],
  toys: [
    'https://images.pexels.com/photos/163036/mario-luigi-yoschi-figures-163036.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/168866/pexels-photo-168866.jpeg?auto=compress&w=400',
  ],
  grocery: [
    'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&w=400',
  ],
  appliances: [
    'https://images.pexels.com/photos/213162/pexels-photo-213162.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&w=400',
  ],
  furniture: [
    'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&w=400',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=400',
  ],
};

// ═══════════ EXPANDED PRODUCT NAMES WITH RICH SUBCATEGORIES ═══════════
const productEntries: { name: string; category: string; subcategory: string; tags: string[] }[] = [
  // ─── Electronics ───
  { name: 'Wireless Bluetooth Headphones Pro', category: 'electronics', subcategory: 'headphones', tags: ['electronics', 'headphones', 'audio', 'wireless'] },
  { name: 'Smart LED TV 55 inch 4K Ultra HD', category: 'electronics', subcategory: 'tv', tags: ['electronics', 'tv', 'smart-tv', '4k'] },
  { name: 'Laptop Intel i7 16GB RAM 512GB SSD', category: 'electronics', subcategory: 'laptop', tags: ['electronics', 'laptop', 'computer', 'work'] },
  { name: 'Mechanical Gaming Keyboard RGB', category: 'electronics', subcategory: 'keyboard', tags: ['electronics', 'keyboard', 'gaming', 'accessory'] },
  { name: 'Wireless Mouse Ergonomic Design', category: 'electronics', subcategory: 'mouse', tags: ['electronics', 'mouse', 'accessory', 'office'] },
  { name: 'Portable Bluetooth Speaker 20W', category: 'electronics', subcategory: 'speaker', tags: ['electronics', 'speaker', 'audio', 'portable'] },

  // ─── Fashion — Dresses & Outfits ───
  { name: 'Elegant Floral Maxi Dress', category: 'fashion', subcategory: 'dress', tags: ['fashion', 'dress', 'women', 'floral', 'party', 'ethnic'] },
  { name: 'Designer Silk Saree Collection', category: 'fashion', subcategory: 'saree', tags: ['fashion', 'saree', 'women', 'ethnic', 'wedding', 'silk'] },
  { name: 'Anarkali Suit Embroidered Premium', category: 'fashion', subcategory: 'suit', tags: ['fashion', 'suit', 'women', 'ethnic', 'party', 'embroidered'] },
  { name: 'Black Cocktail Evening Dress', category: 'fashion', subcategory: 'dress', tags: ['fashion', 'dress', 'women', 'party', 'evening', 'western'] },
  { name: 'Lehenga Choli Bridal Collection', category: 'fashion', subcategory: 'lehenga', tags: ['fashion', 'lehenga', 'women', 'bridal', 'wedding', 'ethnic'] },
  { name: 'Casual Kurti Cotton Printed', category: 'fashion', subcategory: 'kurti', tags: ['fashion', 'kurti', 'women', 'casual', 'cotton', 'daily'] },

  // ─── Fashion — Jewelry & Accessories ───
  { name: 'Gold Plated Kundan Necklace Set', category: 'fashion', subcategory: 'necklace', tags: ['fashion', 'necklace', 'jewelry', 'women', 'kundan', 'wedding', 'ethnic'] },
  { name: 'Diamond Pendant Necklace Sterling Silver', category: 'fashion', subcategory: 'necklace', tags: ['fashion', 'necklace', 'jewelry', 'women', 'diamond', 'silver', 'western'] },
  { name: 'Pearl Drop Earrings Traditional Jhumka', category: 'fashion', subcategory: 'earrings', tags: ['fashion', 'earrings', 'jewelry', 'women', 'jhumka', 'traditional', 'ethnic'] },
  { name: 'Crystal Stud Earrings Rose Gold', category: 'fashion', subcategory: 'earrings', tags: ['fashion', 'earrings', 'jewelry', 'women', 'crystal', 'rosegold', 'western'] },
  { name: 'Bangles Set Gold Plated 12 Pcs', category: 'fashion', subcategory: 'bangles', tags: ['fashion', 'bangles', 'jewelry', 'women', 'gold', 'ethnic', 'set'] },
  { name: 'Charm Bracelet Silver Adjustable', category: 'fashion', subcategory: 'bracelet', tags: ['fashion', 'bracelet', 'jewelry', 'women', 'silver', 'western', 'charm'] },
  { name: 'Statement Ring Emerald Gemstone', category: 'fashion', subcategory: 'ring', tags: ['fashion', 'ring', 'jewelry', 'women', 'gemstone', 'emerald'] },
  { name: 'Maang Tikka Bridal Gold Pearl', category: 'fashion', subcategory: 'maangtikka', tags: ['fashion', 'maangtikka', 'jewelry', 'women', 'bridal', 'ethnic', 'wedding'] },

  // ─── Fashion — Footwear ───
  { name: 'Stiletto Heels Gold Party Wear', category: 'fashion', subcategory: 'heels', tags: ['fashion', 'heels', 'footwear', 'women', 'party', 'gold'] },
  { name: 'Block Heels Embellished Wedding', category: 'fashion', subcategory: 'heels', tags: ['fashion', 'heels', 'footwear', 'women', 'wedding', 'embellished'] },
  { name: 'Women\'s Flat Sandals Ethnic Kolhapuri', category: 'fashion', subcategory: 'sandals', tags: ['fashion', 'sandals', 'footwear', 'women', 'ethnic', 'kolhapuri'] },

  // ─── Fashion — Bags ───
  { name: 'Embroidered Clutch Bag Evening Party', category: 'fashion', subcategory: 'clutch', tags: ['fashion', 'clutch', 'bag', 'women', 'party', 'evening', 'embroidered'] },
  { name: 'Designer Handbag Leather Tote', category: 'fashion', subcategory: 'handbag', tags: ['fashion', 'handbag', 'bag', 'women', 'leather', 'tote', 'office'] },
  { name: 'Potli Bag Silk Drawstring Wedding', category: 'fashion', subcategory: 'potli', tags: ['fashion', 'potli', 'bag', 'women', 'wedding', 'ethnic', 'silk'] },

  // ─── Fashion — Watches ───
  { name: 'Women\'s Analog Watch Rose Gold', category: 'fashion', subcategory: 'watch', tags: ['fashion', 'watch', 'women', 'rosegold', 'analog', 'accessory'] },

  // ─── Fashion — Dupattas & Stoles ───
  { name: 'Silk Dupatta Embroidered Multicolor', category: 'fashion', subcategory: 'dupatta', tags: ['fashion', 'dupatta', 'women', 'ethnic', 'silk', 'embroidered'] },
  { name: 'Pashmina Shawl Pure Wool Kashmir', category: 'fashion', subcategory: 'shawl', tags: ['fashion', 'shawl', 'women', 'wool', 'kashmir', 'winter'] },

  // ─── Fashion — Men ───
  { name: 'Premium Cotton Casual Shirt', category: 'fashion', subcategory: 'shirt', tags: ['fashion', 'shirt', 'men', 'cotton', 'casual'] },
  { name: 'Men\'s Leather Formal Shoes', category: 'fashion', subcategory: 'shoes', tags: ['fashion', 'shoes', 'men', 'leather', 'formal'] },
  { name: 'Denim Jeans Slim Fit', category: 'fashion', subcategory: 'jeans', tags: ['fashion', 'jeans', 'men', 'denim', 'casual'] },
  { name: 'Winter Jacket Waterproof', category: 'fashion', subcategory: 'jacket', tags: ['fashion', 'jacket', 'men', 'winter', 'waterproof'] },
  { name: 'Men\'s Chronograph Watch Steel', category: 'fashion', subcategory: 'watch', tags: ['fashion', 'watch', 'men', 'steel', 'chronograph'] },
  { name: 'Leather Belt Genuine Brown', category: 'fashion', subcategory: 'belt', tags: ['fashion', 'belt', 'men', 'leather', 'accessory'] },
  { name: 'Aviator Sunglasses UV Protection', category: 'fashion', subcategory: 'sunglasses', tags: ['fashion', 'sunglasses', 'men', 'women', 'uv', 'accessory'] },

  // ─── Mobile ───
  { name: 'SmartPhone Pro Max 256GB', category: 'mobile', subcategory: 'smartphone', tags: ['mobile', 'smartphone', 'flagship'] },
  { name: 'Budget Phone 5G 128GB', category: 'mobile', subcategory: 'smartphone', tags: ['mobile', 'smartphone', 'budget', '5g'] },
  { name: 'Flagship Phone Ultra 512GB', category: 'mobile', subcategory: 'smartphone', tags: ['mobile', 'smartphone', 'flagship', 'premium'] },
  { name: 'Phone Lite 4G 64GB', category: 'mobile', subcategory: 'smartphone', tags: ['mobile', 'smartphone', 'budget'] },
  { name: 'Foldable Phone Premium', category: 'mobile', subcategory: 'smartphone', tags: ['mobile', 'smartphone', 'foldable', 'premium'] },
  { name: 'Phone Case Leather Premium', category: 'mobile', subcategory: 'phonecase', tags: ['mobile', 'phonecase', 'accessory', 'leather'] },
  { name: 'Wireless Charger Pad Fast 15W', category: 'mobile', subcategory: 'charger', tags: ['mobile', 'charger', 'wireless', 'accessory'] },
  { name: 'Screen Protector Tempered Glass', category: 'mobile', subcategory: 'screenprotector', tags: ['mobile', 'screenprotector', 'accessory'] },

  // ─── Home & Kitchen ───
  { name: 'Non-Stick Cookware Set 12 Pcs', category: 'homeKitchen', subcategory: 'cookware', tags: ['homeKitchen', 'cookware', 'nonstick'] },
  { name: 'Stainless Steel Pressure Cooker 5L', category: 'homeKitchen', subcategory: 'cookware', tags: ['homeKitchen', 'cookware', 'pressurecooker'] },
  { name: 'Air Fryer Digital 6.5L', category: 'homeKitchen', subcategory: 'appliance', tags: ['homeKitchen', 'airfryer', 'healthy'] },
  { name: 'Mixer Grinder 750W 3 Jar', category: 'homeKitchen', subcategory: 'appliance', tags: ['homeKitchen', 'mixergrinder', 'kitchen'] },
  { name: 'Water Purifier RO+UV+UF', category: 'homeKitchen', subcategory: 'purifier', tags: ['homeKitchen', 'waterpurifier', 'health'] },
  { name: 'Induction Cooktop 2100W', category: 'homeKitchen', subcategory: 'cooktop', tags: ['homeKitchen', 'induction', 'cooking'] },

  // ─── Beauty ───
  { name: 'Face Serum Vitamin C 30ml', category: 'beauty', subcategory: 'skincare', tags: ['beauty', 'serum', 'skincare', 'vitaminc'] },
  { name: 'Hair Oil Argan & Coconut 200ml', category: 'beauty', subcategory: 'haircare', tags: ['beauty', 'hairoil', 'haircare', 'argan'] },
  { name: 'Lipstick Matte Collection Set', category: 'beauty', subcategory: 'makeup', tags: ['beauty', 'lipstick', 'makeup', 'matte'] },
  { name: 'Sunscreen SPF 50+ 100ml', category: 'beauty', subcategory: 'skincare', tags: ['beauty', 'sunscreen', 'skincare', 'spf'] },
  { name: 'Perfume Eau De Toilette 100ml', category: 'beauty', subcategory: 'fragrance', tags: ['beauty', 'perfume', 'fragrance'] },
  { name: 'Bridal Makeup Kit Complete Set', category: 'beauty', subcategory: 'makeup', tags: ['beauty', 'makeup', 'bridal', 'kit', 'wedding'] },
  { name: 'Nail Art Kit Gel Polish 24 Colors', category: 'beauty', subcategory: 'nailart', tags: ['beauty', 'nailart', 'nailpolish', 'gel'] },
  { name: 'Hair Straightener Ceramic Plates', category: 'beauty', subcategory: 'haircare', tags: ['beauty', 'hairstraightener', 'haircare', 'styling'] },

  // ─── Sports ───
  { name: 'Yoga Mat Premium 6mm', category: 'sports', subcategory: 'yoga', tags: ['sports', 'yoga', 'fitness'] },
  { name: 'Dumbbells Set 20kg Adjustable', category: 'sports', subcategory: 'gym', tags: ['sports', 'dumbbells', 'gym', 'fitness'] },
  { name: 'Cricket Bat English Willow', category: 'sports', subcategory: 'cricket', tags: ['sports', 'cricket', 'bat'] },
  { name: 'Football FIFA Approved Size 5', category: 'sports', subcategory: 'football', tags: ['sports', 'football'] },
  { name: 'Badminton Racket Carbon Fiber', category: 'sports', subcategory: 'badminton', tags: ['sports', 'badminton', 'racket'] },
  { name: 'Women\'s Running Shoes Lightweight', category: 'sports', subcategory: 'shoes', tags: ['sports', 'shoes', 'women', 'running', 'fitness'] },

  // ─── Books ───
  { name: 'The Art of Programming', category: 'books', subcategory: 'tech', tags: ['books', 'programming', 'tech'] },
  { name: 'Best Seller Novel Collection', category: 'books', subcategory: 'fiction', tags: ['books', 'novel', 'fiction'] },
  { name: 'Self Help Guide to Success', category: 'books', subcategory: 'selfhelp', tags: ['books', 'selfhelp', 'motivation'] },
  { name: 'Children\'s Story Book Set', category: 'books', subcategory: 'children', tags: ['books', 'children', 'stories'] },
  { name: 'Science Encyclopedia', category: 'books', subcategory: 'education', tags: ['books', 'science', 'encyclopedia'] },

  // ─── Toys ───
  { name: 'Building Blocks 500 Pcs', category: 'toys', subcategory: 'blocks', tags: ['toys', 'blocks', 'educational'] },
  { name: 'Remote Control Car Racing', category: 'toys', subcategory: 'rc', tags: ['toys', 'rc', 'car', 'racing'] },
  { name: 'Board Game Family Pack', category: 'toys', subcategory: 'boardgame', tags: ['toys', 'boardgame', 'family'] },
  { name: 'Soft Toy Teddy Bear Giant', category: 'toys', subcategory: 'softtoy', tags: ['toys', 'teddy', 'softtoy'] },
  { name: 'Educational Robot Kit', category: 'toys', subcategory: 'robot', tags: ['toys', 'robot', 'educational', 'stem'] },

  // ─── Grocery ───
  { name: 'Organic Basmati Rice 5kg', category: 'grocery', subcategory: 'rice', tags: ['grocery', 'rice', 'organic'] },
  { name: 'Cold Pressed Olive Oil 1L', category: 'grocery', subcategory: 'oil', tags: ['grocery', 'oil', 'olive', 'healthy'] },
  { name: 'Premium Dry Fruits Mix 1kg', category: 'grocery', subcategory: 'dryfruits', tags: ['grocery', 'dryfruits', 'premium'] },
  { name: 'Green Tea Collection 100 Bags', category: 'grocery', subcategory: 'tea', tags: ['grocery', 'tea', 'greentea', 'healthy'] },
  { name: 'Organic Honey Pure 500g', category: 'grocery', subcategory: 'honey', tags: ['grocery', 'honey', 'organic'] },

  // ─── Appliances ───
  { name: 'Washing Machine Front Load 7kg', category: 'appliances', subcategory: 'washingmachine', tags: ['appliances', 'washingmachine'] },
  { name: 'Refrigerator Double Door 350L', category: 'appliances', subcategory: 'refrigerator', tags: ['appliances', 'refrigerator', 'fridge'] },
  { name: 'Air Conditioner 1.5 Ton 5 Star', category: 'appliances', subcategory: 'ac', tags: ['appliances', 'ac', 'cooling'] },
  { name: 'Microwave Oven Convection 30L', category: 'appliances', subcategory: 'microwave', tags: ['appliances', 'microwave', 'oven'] },
  { name: 'Vacuum Cleaner Robotic', category: 'appliances', subcategory: 'vacuum', tags: ['appliances', 'vacuum', 'robotic'] },

  // ─── Furniture ───
  { name: 'Ergonomic Office Chair Mesh', category: 'furniture', subcategory: 'chair', tags: ['furniture', 'chair', 'office', 'ergonomic'] },
  { name: 'King Size Bed Sheesham Wood', category: 'furniture', subcategory: 'bed', tags: ['furniture', 'bed', 'sheesham', 'bedroom'] },
  { name: 'Study Table with Bookshelf', category: 'furniture', subcategory: 'table', tags: ['furniture', 'table', 'study', 'bookshelf'] },
  { name: 'Sofa Set 3+1+1 Fabric', category: 'furniture', subcategory: 'sofa', tags: ['furniture', 'sofa', 'livingroom'] },
  { name: 'Dining Table 6 Seater Marble', category: 'furniture', subcategory: 'table', tags: ['furniture', 'table', 'dining', 'marble'] },
];

function generatePrice(category: string): { price: number; originalPrice: number; discount: number } {
  const ranges: Record<string, [number, number]> = {
    electronics: [999, 89999],
    fashion: [299, 9999],
    mobile: [6999, 149999],
    homeKitchen: [499, 24999],
    beauty: [149, 4999],
    sports: [299, 14999],
    books: [99, 1999],
    toys: [199, 4999],
    grocery: [49, 2999],
    appliances: [4999, 79999],
    furniture: [2999, 59999],
  };
  const [min, max] = ranges[category] || [499, 9999];
  const originalPrice = Math.floor(Math.random() * (max - min) + min);
  const discount = Math.floor(Math.random() * 60 + 10);
  const price = Math.floor(originalPrice * (1 - discount / 100));
  return { price, originalPrice, discount };
}

export function generateProducts(): Product[] {
  const products: Product[] = [];
  const sellers = ['TechMart India', 'Fashion Hub', 'MegaStore', 'HomeStyle', 'GadgetWorld', 'BookWorm', 'SportZone', 'BeautyBox', 'JewelCraft', 'StyleQueen'];

  productEntries.forEach((entry, i) => {
    const { price, originalPrice, discount } = generatePrice(entry.category);
    const images = productImages[entry.category] || [];
    products.push({
      id: `${entry.category}-${entry.subcategory}-${i}`,
      sellerId: `seller-${i % sellers.length}`,
      sellerName: sellers[i % sellers.length],
      name: entry.name,
      description: `Premium quality ${entry.name.toLowerCase()}. Best in class product with excellent features and durability. Comes with manufacturer warranty. Top rated by thousands of customers across India. Free delivery available on this product. EMI options available.`,
      price,
      originalPrice,
      discount,
      category: entry.category,
      subcategory: entry.subcategory,
      images: images.length > 0 ? [images[i % images.length]] : ['https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&w=400'],
      rating: +(Math.random() * 2 + 3).toFixed(1),
      reviewCount: Math.floor(Math.random() * 5000 + 100),
      stock: Math.floor(Math.random() * 100 + 5),
      tags: entry.tags,
      specifications: {
        Brand: entry.name.split(' ')[0],
        Category: entry.category,
        Type: entry.subcategory,
        'Warranty': '1 Year',
        'Country of Origin': 'India',
        'Return Policy': '7 Days',
      },
      featured: Math.random() > 0.5,
      createdAt: new Date().toISOString(),
    });
  });
  return products;
}

export function generateReviews(productId: string): Review[] {
  const names = ['Rahul S.', 'Priya M.', 'Amit K.', 'Sneha R.', 'Vikram P.', 'Anita D.', 'Raj T.', 'Meera L.'];
  const comments = [
    'Excellent product! Worth every penny. Delivery was fast and packaging was great.',
    'Good quality but slightly overpriced. Overall satisfied with the purchase.',
    'Amazing product! Exactly as described. Would definitely recommend to others.',
    'Decent product for the price. Could be better but does the job.',
    'Best purchase I have made this year! Absolutely love it.',
    'Product is okay. Expected better quality at this price point.',
    'Superb quality! Fast delivery and well packaged. Five stars!',
    'Very happy with this purchase. Great value for money.',
  ];
  const count = Math.floor(Math.random() * 5 + 3);
  return Array.from({ length: count }, (_, i) => ({
    id: `review-${productId}-${i}`,
    productId,
    userId: `user-${i}`,
    userName: names[i % names.length],
    rating: Math.floor(Math.random() * 3 + 3),
    title: i % 2 === 0 ? 'Great Product!' : 'Good Value',
    comment: comments[i % comments.length],
    helpful: Math.floor(Math.random() * 50),
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
  }));
}
