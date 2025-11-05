"use client";
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products, type Product } from '../data/products';

type CartItem = { productId: string; quantity: number };

type CartContextType = {
  items: CartItem[];
  add: (productId: string, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  totalQuantity: number;
  subtotal: number;
  cartDetails: Array<{ product: Product; quantity: number; lineTotal: number }>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'clothingco_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const add = (productId: string, quantity: number = 1) => {
    setItems(prev => {
      const existing = prev.find(it => it.productId === productId);
      if (existing) {
        return prev.map(it => it.productId === productId ? { ...it, quantity: it.quantity + quantity } : it);
      }
      return [...prev, { productId, quantity }];
    });
  };

  const remove = (productId: string) => setItems(prev => prev.filter(it => it.productId !== productId));
  const setQuantity = (productId: string, quantity: number) => {
    setItems(prev => prev.map(it => it.productId === productId ? { ...it, quantity } : it));
  };
  const clear = () => setItems([]);

  const cartDetails = useMemo(() => {
    return items.map(it => {
      const product = products.find(p => p.id === it.productId)!;
      const lineTotal = product.price * it.quantity;
      return { product, quantity: it.quantity, lineTotal };
    });
  }, [items]);

  const totalQuantity = cartDetails.reduce((sum, it) => sum + it.quantity, 0);
  const subtotal = cartDetails.reduce((sum, it) => sum + it.lineTotal, 0);

  const value: CartContextType = { items, add, remove, setQuantity, clear, totalQuantity, subtotal, cartDetails };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
