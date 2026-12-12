"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { PROTEINS, type Protein, type SizeOption } from "@/data/menu";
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
  return (
    <ItemCtx.Provider value={{ hasProtein, protein, setProtein, choice, setChoice }}>{children}</ItemCtx.Provider>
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
  const price = priceOf(spec, protein, section?.sizeIndex ?? 0);
  if (price === undefined) return { price, item: null };

  const details = [
    protein && PROTEINS.find((p) => p.id === protein)!.label,
    size && sizeLabel(size),
    choice,
  ].filter((d): d is string => !!d);

  return {
    price,
    item: {
      key: [spec.id, protein ?? "", size?.id ?? "", choice ?? ""].join("|"),
      name: spec.orderName,
      details,
      unitPrice: price,
      icon: spec.icon,
    },
  };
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
