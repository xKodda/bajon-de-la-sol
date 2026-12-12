"use client";

import { celebrateAdd } from "@/lib/celebrate";
import { cn } from "@/lib/cn";
import type { ItemSpec } from "@/lib/pricing";
import { useCart } from "@/store/cart";
import { MinusIcon, PlusIcon } from "./icons";
import { useResolvedItem } from "./Scope";

function vibrate() {
  try {
    navigator.vibrate?.(10);
  } catch {
    // algunos navegadores lo bloquean; no es crítico
  }
}

/** − n + controlado. Se usa en la carta y en el carrito. */
export function QuantityStepper({
  qty,
  label,
  onIncrement,
  onDecrement,
  wide = false,
}: {
  qty: number;
  label: string;
  /** Recibe el botón tocado, para anclar la animación. */
  onIncrement: (button: HTMLElement) => void;
  onDecrement: () => void;
  wide?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={`Cantidad de ${label}`}
      data-in-cart=""
      className={cn(
        "flex h-11 shrink-0 items-center rounded-[10px] bg-accent text-bg",
        wide && "w-full justify-between motion-safe:animate-pop",
      )}
    >
      <button
        type="button"
        aria-label={qty === 1 ? `Quitar ${label}` : `Quitar uno de ${label}`}
        onClick={() => {
          onDecrement();
          vibrate();
        }}
        className="grid h-11 w-10 place-items-center transition-transform active:scale-90"
      >
        <MinusIcon />
      </button>
      <span aria-live="polite" key={qty} className="min-w-5 text-center text-[15px] font-bold tabular-nums motion-safe:animate-bump">
        {qty}
      </span>
      <button
        type="button"
        aria-label={`Agregar otro ${label}`}
        onClick={(e) => {
          onIncrement(e.currentTarget);
          vibrate();
        }}
        className="grid h-11 w-10 place-items-center transition-transform active:scale-90"
      >
        <PlusIcon />
      </button>
    </div>
  );
}

/**
 * Botón "Agregar" que se transforma en − 1 + en el mismo lugar.
 * `wide`: ocupa todo el ancho y dice "Agregar" (tarjetas de la grilla).
 */
export function AddToCart({ spec, wide = false }: { spec: ItemSpec; wide?: boolean }) {
  const { item } = useResolvedItem(spec);
  const cart = useCart();
  if (!item) return null;
  const qty = cart.qtyOf(item.key);

  if (qty === 0) {
    return (
      <button
        type="button"
        aria-label={`Agregar ${item.name}${item.details.length ? `, ${item.details.join(", ")}` : ""}`}
        onClick={(e) => {
          cart.add(item);
          vibrate();
          celebrateAdd(e.currentTarget);
        }}
        className={cn(
          "shrink-0 items-center justify-center rounded-[10px] border border-accent/70 text-accent transition-[color,background-color,scale] active:scale-95 active:bg-accent active:text-bg",
          wide ? "flex h-11 w-full gap-1 text-[14.5px] font-bold" : "grid size-11",
        )}
      >
        <PlusIcon />
        {wide && "Agregar"}
      </button>
    );
  }

  return (
    <QuantityStepper
      qty={qty}
      label={item.name}
      onIncrement={(button) => {
        cart.add(item);
        celebrateAdd(button);
      }}
      onDecrement={() => cart.setQty(item.key, qty - 1)}
      wide={wide}
    />
  );
}
