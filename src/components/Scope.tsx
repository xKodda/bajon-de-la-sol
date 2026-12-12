"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { FoodIconName } from "@/components/FoodIcon";
import { PROTEINS, type Protein, type SizeOption } from "@/data/menu";
import { withoutLabel } from "@/lib/ingredients";
import { formatCLP } from "@/lib/format";
import { priceOf, sizeLabel, type ItemSpec } from "@/lib/pricing";
import type { CartItem } from "@/lib/whatsapp";

// ---------- selección de la sección (proteína / tamaño) ----------

type SectionState = {
  hasProtein: boolean;
  protein: Protein;
  setProtein: (p: Protein) => void;
  sizes?: SizeOption[];
  sizeIndex: number;
  setSizeIndex: (i: number) => void;
};

const SectionCtx = createContext<SectionState | null>(null);

export function SectionScope({
  hasProtein = false,
  sizes,
  children,
}: {
  hasProtein?: boolean;
  sizes?: SizeOption[];
  children: ReactNode;
}) {
  const [protein, setProtein] = useState<Protein>("carne");
  const [sizeIndex, setSizeIndex] = useState(0);
  return (
    <SectionCtx.Provider value={{ hasProtein, protein, setProtein, sizes, sizeIndex, setSizeIndex }}>
      {children}
    </SectionCtx.Provider>
  );
}

export const useSectionScope = () => useContext(SectionCtx);

// ---------- selección propia de un producto (promo con proteína, preparación) ----------

type ItemState = {
  hasProtein: boolean;
  protein: Protein;
  setProtein: (p: Protein) => void;
  choice?: string;
  setChoice: (c: string) => void;
  /** Ingredientes que el cliente pidió quitar ("sin mayo"). */
  removed: FoodIconName[];
  toggleRemoved: (name: FoodIconName) => void;
};

const ItemCtx = createContext<ItemState | null>(null);

export function ItemScope({
  hasProtein = false,
  options,
  children,
}: {
  hasProtein?: boolean;
  options?: string[];
  children: ReactNode;
}) {
  const [protein, setProtein] = useState<Protein>("carne");
  const [choice, setChoice] = useState(options?.[0]);
  const [removed, setRemoved] = useState<FoodIconName[]>([]);
  const toggleRemoved = (name: FoodIconName) =>
    setRemoved((r) => (r.includes(name) ? r.filter((n) => n !== name) : [...r, name]));
  return (
    <ItemCtx.Provider value={{ hasProtein, protein, setProtein, choice, setChoice, removed, toggleRemoved }}>
      {children}
    </ItemCtx.Provider>
  );
}

export const useItemScope = () => useContext(ItemCtx);

// ---------- resolución: precio y línea del carrito para la selección actual ----------

export function useResolvedItem(spec: ItemSpec): {
  price: number | undefined;
  item: Omit<CartItem, "qty" | "note"> | null;
} {
  const section = useSectionScope();
  const own = useItemScope();
  const protein = own?.hasProtein ? own.protein : section?.hasProtein ? section.protein : undefined;
  const size = section?.sizes?.[section.sizeIndex];
  const choice = own?.choice;
  const without = withoutLabel(own?.removed ?? []);
  const price = priceOf(spec, protein, section?.sizeIndex ?? 0);
  if (price === undefined) return { price, item: null };

  const details = [
    protein && PROTEINS.find((p) => p.id === protein)!.label,
    size && sizeLabel(size),
    choice,
    without,
  ].filter((d): d is string => !!d);

  return {
    price,
    item: {
      key: [spec.id, protein ?? "", size?.id ?? "", choice ?? "", ...removedKey(own?.removed)].join("|"),
      name: spec.orderName,
      details,
      unitPrice: price,
      icon: spec.icon,
    },
  };
}

/**
 * Parte "sin" de la clave del pedido. Ordenada, para que "sin mayo ni palta" y "sin palta ni mayo"
 * sean la misma línea; y vacía si no se quitó nada, para no duplicar líneas de carritos ya guardados.
 */
function removedKey(removed: FoodIconName[] = []): string[] {
  return removed.length ? [[...removed].sort().join(",")] : [];
}

/** Oculta el producto si no existe para la proteína elegida (ej. Palta en pollo). */
export function AvailableOnly({ spec, children }: { spec: ItemSpec; children: ReactNode }) {
  const { price } = useResolvedItem(spec);
  return price === undefined ? null : children;
}

export function ScopedPrice({ spec, className }: { spec: ItemSpec; className?: string }) {
  const { price } = useResolvedItem(spec);
  return price === undefined ? null : <span className={className}>{formatCLP(price)}</span>;
}

/** "· 11": cuántos productos hay para la proteína elegida. */
export function SectionCount({ counts }: { counts: Record<Protein | "all", number> }) {
  const section = useSectionScope();
  const n = section?.hasProtein ? counts[section.protein] : counts.all;
  return <span className="font-sans text-[15px] font-medium tracking-normal text-muted">· {n}</span>;
}
