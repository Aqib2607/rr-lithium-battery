import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface CartItem {
  productId: number;
  slug: string;
  sku: string;
  nameEn: string;
  nameBn: string;
  priceBdt: number;
  energyKwh: number | null;
  imageUrl: string;
  qty: number;
  stockQty: number;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalBdt: number;
  isDrawerOpen: boolean;
  announcement: string;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  updateQty: (productId: number, qty: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "rrlb_cart_v1";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore storage read errors in restricted environments
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  const addItem = (item: Omit<CartItem, "qty">, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId);
      if (existing) {
        const nextQty = Math.min(item.stockQty, existing.qty + qty);
        return prev.map((i) => (i.productId === item.productId ? { ...i, qty: nextQty } : i));
      }
      return [...prev, { ...item, qty: Math.min(item.stockQty, Math.max(1, qty)) }];
    });
    setAnnouncement(`Added ${item.nameEn} to cart.`);
    setIsDrawerOpen(true);
  };

  const updateQty = (productId: number, qty: number) => {
    if (qty <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, qty: Math.min(i.stockQty, qty) } : i)),
    );
  };

  const removeItem = (productId: number) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
    setAnnouncement("Removed item from cart.");
  };

  const clearCart = () => {
    setItems([]);
    setAnnouncement("Cleared cart.");
  };

  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotalBdt = items.reduce((sum, i) => sum + i.priceBdt * i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotalBdt,
        isDrawerOpen,
        announcement,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
