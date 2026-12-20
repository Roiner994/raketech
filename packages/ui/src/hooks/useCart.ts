'use client';

import { useCallback, useSyncExternalStore } from 'react';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  type: 'digital' | 'physical';
  platform?: string;
  duration?: string;
  image?: string;
  quantity: number;
  variant?: string;
}

export interface UseCartReturn {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string, variant?: string) => void;
  updateQuantity: (id: string, quantity: number, variant?: string) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const DEFAULT_STORAGE_KEY = 'raketech_cart_v1';
const CART_EVENT = 'raketech:cart-updated';
const EMPTY_CART: CartItem[] = [];

const snapshotCache = new Map<string, { raw: string | null; items: CartItem[] }>();

function getStoredCartSnapshot(storageKey: string): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(storageKey);
    const cached = snapshotCache.get(storageKey);
    if (cached && cached.raw === raw) {
      return cached.items;
    }

    if (!raw) {
      snapshotCache.set(storageKey, { raw: null, items: EMPTY_CART });
      return EMPTY_CART;
    }

    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed)
      ? parsed.filter(
          (item): item is CartItem =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.title === 'string' &&
            typeof item.price === 'number' &&
            typeof item.quantity === 'number' &&
            item.quantity > 0
        )
      : EMPTY_CART;

    snapshotCache.set(storageKey, { raw, items });
    return items;
  } catch {
    return EMPTY_CART;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function saveCart(storageKey: string, nextItems: CartItem[]) {
  if (typeof window === 'undefined') return;
  try {
    const raw = JSON.stringify(nextItems);
    window.localStorage.setItem(storageKey, raw);
    snapshotCache.set(storageKey, { raw, items: nextItems });
    window.dispatchEvent(new CustomEvent(CART_EVENT, { detail: storageKey }));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function subscribeToCart(storageKey: string, onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === storageKey) {
      onStoreChange();
    }
  };

  const handleLocalChange = (event: Event) => {
    const detail = (event as CustomEvent<string>).detail;
    if (!detail || detail === storageKey) {
      onStoreChange();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(CART_EVENT, handleLocalChange);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(CART_EVENT, handleLocalChange);
  };
}

export function useCart(storageKey = DEFAULT_STORAGE_KEY): UseCartReturn {
  const subscribe = useCallback(
    (onStoreChange: () => void) => subscribeToCart(storageKey, onStoreChange),
    [storageKey]
  );

  const getSnapshot = useCallback(
    () => getStoredCartSnapshot(storageKey),
    [storageKey]
  );

  const items = useSyncExternalStore(subscribe, getSnapshot, getServerCartSnapshot);

  const addItem = useCallback(
    (newItem: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
      const qtyToAdd = newItem.quantity ?? 1;
      const prev = getStoredCartSnapshot(storageKey);
      const existing = prev.find(
        (i) => i.id === newItem.id && i.variant === newItem.variant
      );

      const next = existing
        ? prev.map((i) =>
            i.id === newItem.id && i.variant === newItem.variant
              ? { ...i, quantity: i.quantity + qtyToAdd }
              : i
          )
        : [...prev, { ...newItem, quantity: qtyToAdd }];

      saveCart(storageKey, next);
    },
    [storageKey]
  );

  const removeItem = useCallback(
    (id: string, variant?: string) => {
      const prev = getStoredCartSnapshot(storageKey);
      saveCart(
        storageKey,
        prev.filter((i) => !(i.id === id && i.variant === variant))
      );
    },
    [storageKey]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number, variant?: string) => {
      const prev = getStoredCartSnapshot(storageKey);
      const next =
        quantity <= 0
          ? prev.filter((i) => !(i.id === id && i.variant === variant))
          : prev.map((i) =>
              i.id === id && i.variant === variant ? { ...i, quantity } : i
            );
      saveCart(storageKey, next);
    },
    [storageKey]
  );

  const clearCart = useCallback(() => {
    saveCart(storageKey, EMPTY_CART);
  }, [storageKey]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { items, addItem, removeItem, updateQuantity, clearCart, total, itemCount };
}
