"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { ingredientLabel, withoutLabel } from "@/lib/ingredients";
import { FoodIcon, type FoodIconName } from "./FoodIcon";
import { useItemScope } from "./Scope";

const ITALIAN_FLAG = "palta,mayo,tomate";
const COACH_KEY = "bajondelasol:tip-quitar-ingrediente";
/** Tamaño del círculo (size-9) + separación (gap-1.5), para apuntar la flecha del globito. */
const CHIP_STEP_PX = 42;

/**
 * Ingredientes dibujados bajo la descripción. Cada uno se puede tocar para pedirlo "sin"
 * antes de agregar (queda tachado y se anota en el pedido). Los de `fixed` son la base
 * del producto y solo se muestran.
 *
 * `coach`: en un solo producto de la carta, la primera vez que aparece en pantalla se hace
 * una demostración (un ingrediente se tacha y destacha solo) con un globito que lo explica.
 */
export function IngredientIcons({
  items,
  fixed = [],
  productName,
  coach = false,
}: {
  items: FoodIconName[];
  fixed?: FoodIconName[];
  productName: string;
  coach?: boolean;
}) {
  const own = useItemScope();
  const removed = own?.removed ?? [];
  const without = withoutLabel(removed);
  const demoIndex = items.findIndex((n) => !fixed.includes(n));
  const { ref, tip, demoOff, dismiss } = useCoach(coach && !!own && demoIndex >= 0);

  return (
    <div ref={ref} className="relative mt-1.5">
      <div role="group" aria-label={`Ingredientes de ${productName}`} className="flex flex-wrap items-center gap-1.5">
        {items.map((name, i) => {
          const style = { "--i": i } as CSSProperties;
          const label = ingredientLabel(name);

          if (!own || fixed.includes(name)) {
            return (
              <span key={name} aria-hidden="true" title={label} style={style} className="pop-in-view grid size-9 place-items-center rounded-full bg-text/[0.07]">
                <FoodIcon name={name} className="size-6" />
              </span>
            );
          }

          const off = removed.includes(name);
          // En la demostración se ve tachado, pero no se quita de verdad.
          const shownOff = off || (demoOff && i === demoIndex);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={off}
              aria-label={`Sin ${label.toLowerCase()}`}
              title={off ? `Volver a poner ${label.toLowerCase()}` : `Quitar ${label.toLowerCase()}`}
              onClick={() => {
                dismiss();
                own.toggleRemoved(name);
              }}
              style={style}
              className={cn(
                "pop-in-view relative grid size-9 place-items-center rounded-full transition-[background-color,box-shadow,scale] active:scale-90",
                shownOff ? "bg-transparent ring-1 ring-danger/60" : "bg-text/[0.07]",
              )}
            >
              {/* El key reinicia el rebote cada vez que cambia. */}
              <span key={String(shownOff)} className={cn("block size-6 transition-opacity motion-safe:animate-pop", shownOff && "opacity-35 grayscale")}>
                <FoodIcon name={name} className="size-full" />
              </span>
              {/* Raya que tacha el ingrediente: se "dibuja" de izquierda a derecha. */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute h-[2.5px] w-7 -rotate-45 rounded-full bg-danger transition-[scale] duration-200 ease-out",
                  shownOff ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          );
        })}
        {items.join() === ITALIAN_FLAG && removed.length === 0 && (
          <span aria-hidden="true" className="pop-in-view ml-1 text-[12px] italic text-muted" style={{ "--i": items.length } as CSSProperties}>
            ¡como la bandera de Italia!
          </span>
        )}
      </div>

      <p aria-live="polite" className="text-[13px] font-semibold text-danger">
        {without && (
          <span key={without} className="mt-1 block motion-safe:animate-fade">
            {without}
          </span>
        )}
      </p>

      {tip && (
        <div role="status" className="absolute left-0 top-11 z-20 motion-safe:animate-rise">
          {/* Flechita apuntando al ingrediente de la demostración. */}
          <span
            aria-hidden="true"
            className="absolute -top-1.5 size-3 rotate-45 rounded-[2px] bg-text"
            style={{ left: demoIndex * CHIP_STEP_PX + 12 }}
          />
          <button
            type="button"
            onClick={dismiss}
            className="relative flex items-center gap-2 rounded-[10px] bg-text py-2 pl-3 pr-2 text-left text-[13.5px] font-semibold text-bg shadow-lg shadow-black/40"
          >
            Toca un ingrediente para quitarlo
            <span className="rounded-md bg-bg/10 px-2 py-0.5 text-[12.5px]">Ok</span>
          </button>
        </div>
      )}
    </div>
  );
}

/** Demostración de una sola vez: espera a que la fila se vea, tacha y destacha, y muestra el globito. */
function useCoach(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [tip, setTip] = useState(false);
  const [demoOff, setDemoOff] = useState(false);

  const dismiss = () => {
    timers.current.forEach(clearTimeout);
    timers.current.length = 0;
    setTip(false);
    setDemoOff(false);
  };

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    try {
      if (localStorage.getItem(COACH_KEY)) return;
    } catch {
      return; // sin almacenamiento no se puede recordar: mejor no insistir en cada visita
    }

    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          localStorage.setItem(COACH_KEY, "1");
        } catch {
          // no es crítico
        }
        at(500, () => {
          setTip(true);
          setDemoOff(true);
        });
        at(1300, () => setDemoOff(false));
        at(2000, () => setDemoOff(true));
        at(2800, () => setDemoOff(false));
        at(7000, () => setTip(false));
      },
      // Que la fila esté bien a la vista (no tapada por la barra de categorías ni la del pedido).
      { threshold: 1, rootMargin: "-80px 0px -120px 0px" },
    );
    observer.observe(el);
    const pending = timers.current;
    return () => {
      observer.disconnect();
      pending.forEach(clearTimeout);
    };
  }, [enabled]);

  return { ref, tip, demoOff, dismiss };
}
