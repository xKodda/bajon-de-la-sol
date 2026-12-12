"use client";

import { useCallback, useRef, useState } from "react";
import { formatCLP } from "@/lib/format";
import { useCart } from "@/store/cart";
import { CartSheet } from "./CartSheet";

/** Barra fija "Ver pedido · 3 productos · $12.500". Solo aparece con productos. */
export function CartBar() {
  const { count, total } = useCart();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    // Devuelve el foco al botón que abrió el carrito (si sigue visible).
    requestAnimationFrame(() => buttonRef.current?.focus());
  }, []);

  return (
    <>
      {count > 0 && !open && (
        <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))]">
          <button
            ref={buttonRef}
            type="button"
            data-cart-bar=""
            onClick={() => setOpen(true)}
            className="mx-auto flex h-14 w-full max-w-[456px] items-center gap-2 rounded-xl bg-accent px-4 text-bg shadow-lg shadow-black/40 motion-safe:animate-rise"
          >
            <span className="text-[16px] font-bold">Ver pedido</span>
            <span className="flex-1 text-left text-[14px] font-semibold opacity-75">
              ·{" "}
              <span key={count} className="inline-block tabular-nums motion-safe:animate-bump">
                {count}
              </span>{" "}
              {count === 1 ? "producto" : "productos"} ·
            </span>
            <span className="text-[16px] font-bold tabular-nums">{formatCLP(total)}</span>
          </button>
        </div>
      )}
      {open && <CartSheet onClose={close} />}
    </>
  );
}
