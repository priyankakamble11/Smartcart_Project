import { useState, useEffect } from 'react';
import { X, Search, Sparkles, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { visualSearch, type AISuggestion } from '../lib/aiEngine';
import { useStore } from '../lib/store';
import { Link } from 'react-router-dom';

interface VisualSearchModalProps {
  file: File;
  onClose: () => void;
}

export default function VisualSearchModal({ file, onClose }: VisualSearchModalProps) {
  const { products } = useStore();
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<{ detectedAttributes: string[]; suggestions: AISuggestion[] } | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  const getVisualClues = (img: HTMLImageElement): { centerColor: string; globalColor: string; isVertical: boolean } => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return { centerColor: '#ffffff', globalColor: '#ffffff', isVertical: false };

    canvas.width = 10;
    canvas.height = 10;
    ctx.drawImage(img, 0, 0, 10, 10);
    const data = ctx.getImageData(0, 0, 10, 10).data;

    const getAvg = (indices: number[]) => {
      let r = 0, g = 0, b = 0;
      indices.forEach(idx => {
        r += data[idx * 4];
        g += data[idx * 4 + 1];
        b += data[idx * 4 + 2];
      });
      const c = indices.length;
      return `#${Math.round(r/c).toString(16).padStart(2, '0')}${Math.round(g/c).toString(16).padStart(2, '0')}${Math.round(b/c).toString(16).padStart(2, '0')}`;
    };

    // Center indices: 3x3 block in the middle
    const centerIndices = [33, 34, 35, 36, 43, 44, 45, 46, 53, 54, 55, 56, 63, 64, 65, 66];
    const globalIndices = Array.from({length: 100}, (_, i) => i);

    return { 
      centerColor: getAvg(centerIndices),
      globalColor: getAvg(globalIndices),
      isVertical: img.height > img.width 
    };
  };
  const [forcedCategory, setForcedCategory] = useState<string | null>(null);
  const [showRefiner, setShowRefiner] = useState(false);

  useEffect(() => {
    const performSearch = async (clues: any) => {
      const searchContext = useStore.getState().searchQuery;
      const data = await visualSearch(file, products, { ...clues, searchContext, forcedCategory });
      setResults(data);
      setLoading(false);
    };

    const img = new Image();
    img.onload = () => {
      const clues = getVisualClues(img);
      setImagePreview(img.src);
      performSearch(clues);
    };
    
    const reader = new FileReader();
    reader.onloadend = () => { img.src = reader.result as string; };
    reader.readAsDataURL(file);
  }, [file, products, forcedCategory]);

  const categories = ['electronics', 'fashion', 'mobile', 'homeKitchen', 'beauty', 'sports', 'books', 'grocery'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
      >
        {/* Left Side: Uploaded Image */}
        <div className="md:w-1/3 bg-gray-100 relative min-h-[300px]">
          {imagePreview ? (
            <img src={imagePreview} alt="Search" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageIcon className="text-gray-300 w-16 h-16" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-8 left-8 text-white max-w-[80%]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 mb-2">Smart Scan Active</p>
            <h3 className="text-2xl font-bold flex items-center gap-2 mb-2">
              <Sparkles className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              Neural Match
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Our AI is analyzing patterns, texture, and silhouette to find your perfect pieces.
            </p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition md:hidden"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Right Side: Results */}
        <div className="md:w-2/3 p-4 md:p-8 overflow-y-auto bg-gray-50/50 flex flex-col relative">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Visual Discovery Engine</h2>
              <p className="text-sm text-gray-500 font-medium whitespace-nowrap">Curated matches based on your unique reference</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-200 rounded-full transition hidden md:block"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>

          {loading ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
              <div className="relative mb-6">
                <div className="w-24 h-24 border-[6px] border-orange-100 border-t-orange-500 rounded-full animate-spin" />
                <Search className="absolute inset-x-0 inset-y-0 m-auto text-orange-500 w-10 h-10 animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Visual DNA...</h3>
              <p className="text-sm text-gray-500 max-sm">
                Scanning through thousands of products to identify the closest design matches and styles.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Interactive Tags */}
              <div className="relative">
                <div className="flex flex-wrap gap-2 items-center">
                  {results?.detectedAttributes.map((attr, idx) => (
                    <button
                      key={idx}
                      onClick={() => idx === 0 && setShowRefiner(!showRefiner)}
                      className={`px-4 py-1.5 bg-white border ${idx === 0 ? 'border-orange-500 text-orange-700 hover:bg-orange-50 cursor-pointer' : 'border-gray-200 text-gray-700 cursor-default'} text-xs font-bold rounded-full shadow-sm flex items-center gap-2 transition`}
                    >
                      <div className={`w-1.5 h-1.5 ${idx === 0 ? 'bg-orange-500' : 'bg-gray-400'} rounded-full animate-pulse`} /> 
                      {attr}
                    </button>
                  ))}
                  <p className="text-[10px] text-gray-400 font-medium italic ml-2">Click tag to correct</p>
                </div>

                <AnimatePresence>
                  {showRefiner && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 p-4 bg-white border border-gray-200 rounded-2xl shadow-2xl z-10 w-full max-w-sm"
                    >
                      <p className="text-xs font-bold text-gray-900 mb-3 uppercase tracking-wider">Refine AI Suggestion</p>
                      <div className="grid grid-cols-2 gap-2">
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => { setForcedCategory(cat); setShowRefiner(false); setLoading(true); }}
                            className={`px-3 py-2 text-left text-xs rounded-xl transition ${forcedCategory === cat ? 'bg-orange-500 text-white' : 'hover:bg-orange-50 text-gray-700'}`}
                          >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Consolidated Results Section */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gray-200" />
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">AI Visual matches</h3>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gray-200" />
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {results?.suggestions.map((s) => (
                    <ProductResultCard key={s.product.id} suggestion={s} onClose={onClose} />
                  ))}
                </div>
              </section>

              <div className="p-6 bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-3xl border border-orange-200 flex items-start gap-4">
                <div className="p-2 bg-white rounded-xl shadow-sm">
                  <Sparkles className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-orange-900 mb-1">AI Feedback System</p>
                  <p className="text-xs text-orange-800/80 leading-relaxed italic font-medium">
                    "This visual engine is in its learning phase. If the {results?.detectedAttributes?.[0]?.toLowerCase()} detection is not what you expected, please correct it using the tags above. This helps the AI refine its design pattern recognition."
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function ProductResultCard({ suggestion, onClose }: { suggestion: AISuggestion; onClose: () => void }) {
  const { product, reason, confidence, tag } = suggestion;
  return (
    <Link
      to={`/product/${product.id}`}
      onClick={onClose}
      className={`group bg-white p-2 rounded-2xl border-2 transition-all duration-300 ${
        tag === 'similar' 
          ? 'border-transparent hover:border-orange-400 hover:shadow-xl' 
          : 'border-transparent hover:border-blue-400 hover:shadow-xl'
      }`}
    >
      <div className="aspect-square rounded-xl overflow-hidden mb-3 relative bg-gray-50">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
        <div className={`absolute top-2 right-2 px-2 py-0.5 text-white text-[10px] font-black rounded-lg shadow-md ${
          confidence > 98 ? 'bg-green-500 animate-pulse' : 'bg-black/60 backdrop-blur-md'
        }`}>
          {Math.round(confidence)}%
        </div>
      </div>
      <div className="px-1">
        <h4 className="text-[11px] font-bold text-gray-900 line-clamp-1 mb-0.5">{product.name}</h4>
        <div className="flex items-center justify-between">
          <p className="text-xs font-black text-orange-600">₹{product.price.toLocaleString('en-IN')}</p>
          <span className="text-[8px] text-gray-400 font-bold uppercase">{product.subcategory}</span>
        </div>
      </div>
    </Link>
  );
}
