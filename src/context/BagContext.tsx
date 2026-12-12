import React, { createContext, useContext, useEffect, useState } from 'react';
import { SOAP_CATALOG } from '../data/catalog';
import type { SoapId } from '../types';

type CartState = Partial<Record<SoapId, number>>;

interface BagContextValue {
  cart: CartState;
  drawerOpen: boolean;
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  orderPlaced: boolean;
  setOrderPlaced: React.Dispatch<React.SetStateAction<boolean>>;
  totalItems: number;
  cartSubtotal: number;
  freeShipRemaining: number;
  updateCart: (id: SoapId, delta: number) => void;
}

const STORAGE_KEY = 'saffronwood_bag_v1';

const BagContext = createContext<BagContextValue | null>(null);

function loadInitialCart(): CartState {
  if (typeof window === 'undefined') return { soap_m: 1 };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { soap_m: 1 };
    const parsed = JSON.parse(raw) as CartState;
    if (parsed && typeof parsed === 'object') return parsed;
  } catch {
    // Ignore storage access errors
  }
  return { soap_m: 1 };
}

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState>(loadInitialCart);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage access errors
    }
  }, [cart]);

  const totalItems = Object.values(cart).reduce((a, b) => a + (b || 0), 0);
  const cartSubtotal = SOAP_CATALOG.reduce(
    (sum, item) => sum + (cart[item.id] || 0) * item.price,
    0
  );
  const freeShipRemaining = Math.max(0, 999 - cartSubtotal);

  const updateCart = (id: SoapId, delta: number) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      const copy: CartState = { ...prev };
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  };

  return (
    <BagContext.Provider
      value={{
        cart,
        drawerOpen,
        setDrawerOpen,
        orderPlaced,
        setOrderPlaced,
        totalItems,
        cartSubtotal,
        freeShipRemaining,
        updateCart,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error('useBag must be used inside BagProvider');
  }
  return ctx;
}
