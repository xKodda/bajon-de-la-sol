"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react";
import { cartTotal, type CartItem } from "@/lib/whatsapp";

const STORAGE_KEY = "bajondelasol:carrito:v3";

type State = { items: CartItem[]; hydrated: boolean };

type Action =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; item: Omit<CartItem, "qty" | "note"> }
  | { type: "setQty"; key: string; qty: number }
  | { type: "setNote"; key: string; note: string }
  | { type: "clear" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      // Si el usuario ya agregó algo antes de terminar de cargar, se respeta lo nuevo.
      return { items: state.items.length ? state.items : action.items, hydrated: true };
    case "add": {
      const found = state.items.some((i) => i.key === action.item.key);
      const items = found
        ? state.items.map((i) => (i.key === action.item.key ? { ...i, qty: i.qty + 1 } : i))
        : [...state.items, { ...action.item, qty: 1 }];
      return { ...state, items };
    }
    case "setQty":
      return {
        ...state,
        items:
          action.qty <= 0
            ? state.items.filter((i) => i.key !== action.key)
            : state.items.map((i) => (i.key === action.key ? { ...i, qty: action.qty } : i)),
      };
    case "setNote":
      return { ...state, items: state.items.map((i) => (i.key === action.key ? { ...i, note: action.note } : i)) };
    case "clear":
      return { ...state, items: [] };
  }
}

function isCartItem(x: unknown): x is CartItem {
  if (typeof x !== "object" || x === null) return false;
  const i = x as Record<string, unknown>;
  return (
    typeof i.key === "string" &&
    typeof i.name === "string" &&
    Array.isArray(i.details) &&
    typeof i.unitPrice === "number" &&
    typeof i.qty === "number" &&
    i.qty > 0
  );
}

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  qtyOf: (key: string) => number;
  add: (item: Omit<CartItem, "qty" | "note">) => void;
  setQty: (key: string, qty: number) => void;
  setNote: (key: string, note: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], hydrated: false });

  // localStorage solo se lee después de montar: el HTML del servidor y el primer render coinciden.
  useEffect(() => {
    let items: CartItem[] = [];
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(parsed)) items = parsed.filter(isCartItem);
    } catch {
      // datos corruptos o almacenamiento bloqueado: se parte con el carrito vacío
    }
    dispatch({ type: "hydrate", items });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // modo privado o cuota llena: el carrito sigue funcionando en memoria
    }
  }, [state]);

  const value = useMemo<CartContextValue>(() => {
    const { items } = state;
    return {
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: cartTotal(items),
      qtyOf: (key) => items.find((i) => i.key === key)?.qty ?? 0,
      add: (item) => dispatch({ type: "add", item }),
      setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
      setNote: (key, note) => dispatch({ type: "setNote", key, note }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
