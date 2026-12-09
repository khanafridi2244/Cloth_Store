import React, { createContext, useContext, useState, useEffect } from "react";
import type { CartItem, Product } from "../types";

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  totalMeters: number;
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  addToCart: (product: Product, meters: number, colorName?: string, image?: string) => void;
  updateMeters: (productId: string, color: string, meters: number) => void;
  removeFromCart: (productId: string, color: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "zl_fabric_cart";
const FREE_SHIPPING_THRESHOLD = 5000;
const STANDARD_SHIPPING = 250;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, meters: number, colorName?: string, image?: string) => {
    const selectedColor = colorName || product.colors?.[0]?.name || "Standard";
    const selectedImage =
      image ||
      product.colors?.find((c) => c.name === selectedColor)?.image ||
      product.images?.[0] ||
      "";

    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product._id && i.color === selectedColor
      );
      if (idx > -1) {
        const next = [...prev];
        const newMeters = Math.min(product.stockMeters, next[idx].meters + meters);
        next[idx] = { ...next[idx], meters: Number(newMeters.toFixed(2)) };
        return next;
      }
      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          slug: product.slug,
          image: selectedImage,
          color: selectedColor,
          pricePerMeter: product.pricePerMeter,
          meters: Number(meters.toFixed(2)),
          stockMeters: product.stockMeters,
          minOrderMeters: product.minOrderMeters || 1,
        },
      ];
    });
  };

  const updateMeters = (productId: string, color: string, meters: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId === productId && item.color === color) {
          const clamped = Math.max(
            item.minOrderMeters || 1,
            Math.min(item.stockMeters, meters)
          );
          return { ...item, meters: Number(clamped.toFixed(2)) };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId: string, color: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.color === color))
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce(
    (sum, item) => sum + Math.round(item.pricePerMeter * item.meters),
    0
  );
  const totalMeters = items.reduce((sum, item) => sum + item.meters, 0);
  const shippingFee =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const totalAmount = subtotal + shippingFee;

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount: items.length,
        totalMeters,
        subtotal,
        shippingFee,
        totalAmount,
        addToCart,
        updateMeters,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
