import React, { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image?: string;
  discount?: number;
  isNewArrival?: boolean;
}

interface WishlistContextType {
  items: Product[];
  totalItems: number;
  loading: boolean;
  toggleWishlist: (product: Product) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const loadWishlist = useCallback(async () => {
    if (isAuthenticated) {
      try {
        setLoading(true);
        const res = await api.get('/wishlist');
        setItems(res.data.products || []);
      } catch {
        const saved = localStorage.getItem('wishlistItems');
        if (saved) setItems(JSON.parse(saved));
      } finally {
        setLoading(false);
      }
    } else {
      const saved = localStorage.getItem('wishlistItems');
      if (saved) setItems(JSON.parse(saved));
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  useEffect(() => {
    localStorage.setItem('wishlistItems', JSON.stringify(items));
  }, [items]);

  const toggleWishlist = async (product: Product) => {
    const exists = items.some((i) => i._id === product._id);
    
    if (isAuthenticated) {
      try {
        if (exists) {
          await api.delete(`/wishlist/${product._id}`);
          toast.success(`${product.name} removed from wishlist`);
        } else {
          await api.post('/wishlist', { productId: product._id });
          toast.success(`${product.name} added to wishlist`);
        }
        await loadWishlist();
      } catch {
        toggleLocal(product, exists);
      }
    } else {
      toggleLocal(product, exists);
    }
  };

  const toggleLocal = (product: Product, exists: boolean) => {
    if (exists) {
      setItems((prev) => prev.filter((i) => i._id !== product._id));
      toast.success(`${product.name} removed from wishlist`);
    } else {
      setItems((prev) => [...prev, product]);
      toast.success(`${product.name} added to wishlist`);
    }
  };

  const isInWishlist = (productId: string) => {
    return items.some((i) => i._id === productId);
  };

  return (
    <WishlistContext.Provider value={{ items, totalItems: items.length, loading, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
