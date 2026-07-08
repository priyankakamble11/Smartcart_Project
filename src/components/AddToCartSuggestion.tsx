import { useState, useEffect } from 'react';
import { useStore } from '../lib/store';
import { getQuickSuggestions } from '../lib/aiEngine';
import AISuggestionPanel from './AISuggestionPanel';
import type { Product } from '../lib/types';
import { t } from '../lib/translations';

/**
 * This component listens for add-to-cart events and shows
 * an AI suggestion popup when a product is added.
 */
export default function AddToCartSuggestion() {
  const { products, language } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [lastProduct, setLastProduct] = useState<Product | null>(null);
  const [suggestions, setSuggestions] = useState<ReturnType<typeof getQuickSuggestions>>([]);

  // Subscribe to cart changes
  useEffect(() => {
    const unsub = useStore.subscribe(
      (state, prevState) => {
        // Detect new item added (cart grew)
        if (state.cart.length > prevState.cart.length) {
          // Find the newly added product
          const prevIds = new Set(prevState.cart.map(c => c.product.id));
          const newItem = state.cart.find(c => !prevIds.has(c.product.id));
          if (newItem) {
            const cartIds = new Set(state.cart.map(c => c.product.id));
            const quick = getQuickSuggestions(newItem.product, products, cartIds, 4);
            if (quick.length > 0) {
              setLastProduct(newItem.product);
              setSuggestions(quick);
              setShowModal(true);
            }
          }
        }
      }
    );
    return unsub;
  }, [products]);

  if (!showModal || suggestions.length === 0) return null;

  return (
    <AISuggestionPanel
      suggestions={suggestions}
      title={`Added "${lastProduct?.name.split(' ').slice(0, 4).join(' ')}..." — ${t('recommended', language)}:`}
      variant="modal"
      onClose={() => setShowModal(false)}
    />
  );
}
