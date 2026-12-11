"use client";

import { useCart } from "@/store/cart";
import type { ItemSpec } from "@/lib/pricing";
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
}: {
  qty: number;
  label: string;
  onIncrement: () => void;
  onDecrement: () => void;
}) {
  return (
    <div role="group" aria-label={`Cantidad de ${label}`} className="flex h-11 shrink-0 items-center rounded-[10px] bg-accent text-bg">
      <button
        type="button"
        aria-label={qty === 1 ? `Quitar ${label}` : `Quitar uno de ${label}`}
        onClick={() => {
          onDecrement();
          vibrate();
        }}
        className="grid h-11 w-10 place-items-center"
      >
        <MinusIcon />
      </button>
      <span aria-live="polite" className="min-w-5 text-center text-[15px] font-bold tabular-nums">
        {qty}
      </span>
      <button
        type="button"
        aria-label={`Agregar otro ${label}`}
        onClick={() => {
          onIncrement();
          vibrate();
        }}
        className="grid h-11 w-10 place-items-center"
      >
        <PlusIcon />
      </button>
    </div>
  );
}

/** Botón "Agregar" que se transforma en − 1 + en el mismo lugar. */
export function AddToCart({ spec }: { spec: ItemSpec }) {
  const { item } = useResolvedItem(spec);
  const cart = useCart();
  if (!item) return null;
  const qty = cart.qtyOf(item.key);

  if (qty === 0) {
    return (
      <button
        type="button"
        aria-label={`Agregar ${item.name}${item.details.length ? `, ${item.details.join(", ")}` : ""}`}
        onClick={() => {
          cart.add(item);
          vibrate();
        }}
        className="grid size-11 shrink-0 place-items-center rounded-[10px] border border-accent/70 text-accent transition-colors active:bg-accent active:text-bg"
      >
        <PlusIcon />
      </button>
    );
  }

  return (
    <QuantityStepper
      qty={qty}
      label={item.name}
      onIncrement={() => cart.add(item)}
      onDecrement={() => cart.setQty(item.key, qty - 1)}
    />
  );
}
