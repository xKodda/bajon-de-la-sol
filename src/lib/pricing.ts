import type { Price, Protein, SizeOption } from "@/data/menu";

/**
 * Lo mínimo de un producto que necesitan los componentes de cliente
 * (serializable, se arma en el servidor).
 */
export type ItemSpec = {
  id: string;
  /** Nombre como aparece en el pedido: "Churrasco Italiano". */
  orderName: string;
  price?: Price;
  prices?: Partial<Record<Protein, Price>>;
  options?: { label: string; values: string[] };
  /** Ilustración para la fila del carrito. */
  icon?: string;
};

export function priceOf(
  spec: Pick<ItemSpec, "price" | "prices">,
  protein: Protein | undefined,
  sizeIndex: number,
): number | undefined {
  const raw = spec.prices ? (protein ? spec.prices[protein] : undefined) : spec.price;
  if (raw === undefined) return undefined;
  return Array.isArray(raw) ? raw[sizeIndex] : raw;
}

export function sizeLabel(size: SizeOption): string {
  return size.detail ? `${size.label} ${size.detail}` : size.label;
}
