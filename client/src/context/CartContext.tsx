import React, { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  loading: boolean;
  addToCart: (product: { _id: string; name: string; price: number; image?: string }) => Promise<void>;
  updateQty: (productId: string, quantity: number) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Load cart
  const loadCart = useCallback(async () => {
    if (isAuthenticated) {
      try {
        setLoading(true);
        const res = await api.get('/cart');
        const cartItems: CartItem[] = res.data.items.map((item: any) => ({
          productId: item.productId._id || item.productId,
          name: item.productId.name || item.name,
          price: item.productId.price || item.price,
          quantity: item.quantity,
          image: item.productId.image || '',
        }));
        setItems(cartItems);
      } catch {
        // fallback to localStorage
        const saved = localStorage.getItem('cartItems');
        if (saved) setItems(JSON.parse(saved));
      } finally {
        setLoading(false);
      }
    } else {
      const saved = localStorage.getItem('cartItems');
      if (saved) setItems(JSON.parse(saved));
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Save to localStorage as fallback
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(items));
  }, [items]);

  const addToCart = async (product: { _id: string; name: string; price: number; image?: string }) => {
    if (isAuthenticated) {
      try {
        await api.post('/cart', { productId: product._id, quantity: 1 });
        await loadCart();
      } catch {
        // fallback
        addToLocalCart(product);
      }
    } else {
      addToLocalCart(product);
    }
  };

  const addToLocalCart = (product: { _id: string; name: string; price: number; image?: string }) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === product._id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId: product._id, name: product.name, price: product.price, quantity: 1, image: product.image }];
    });
  };

  const updateQty = async (productId: string, quantity: number) => {
    if (isAuthenticated) {
      try {
        if (quantity <= 0) {
          await api.delete(`/cart/${productId}`);
        } else {
          await api.put(`/cart/${productId}`, { quantity });
        }
        await loadCart();
      } catch {
        updateLocalQty(productId, quantity);
      }
    } else {
      updateLocalQty(productId, quantity);
    }
  };

  const updateLocalQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
      );
    }
  };

  const removeItem = async (productId: string) => {
    if (isAuthenticated) {
      try {
        await api.delete(`/cart/${productId}`);
        await loadCart();
      } catch {
        setItems((prev) => prev.filter((i) => i.productId !== productId));
      }
    } else {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
    }
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('cartItems');
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, totalItems, subtotal, loading, addToCart, updateQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
