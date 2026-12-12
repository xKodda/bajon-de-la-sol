import type { CSSProperties } from "react";
import { FoodIcon, INGREDIENT_LABELS, type FoodIconName } from "./FoodIcon";

const ITALIAN_FLAG = "palta,mayo,tomate";

/**
 * Fila de ingredientes dibujados bajo la descripción: se entiende la preparación de un vistazo.
 * Decorativa para lectores de pantalla (la descripción ya lo dice en texto).
 */
export function IngredientIcons({ items }: { items: FoodIconName[] }) {
  return (
    <div aria-hidden="true" className="mt-1.5 flex flex-wrap items-center gap-1">
      {items.map((name, i) => (
        <span
          key={name}
          title={INGREDIENT_LABELS[name]}
          style={{ "--i": i } as CSSProperties}
          className="pop-in-view grid size-7 place-items-center rounded-full bg-text/[0.07]"
        >
          <FoodIcon name={name} className="size-5" />
        </span>
      ))}
      {items.join() === ITALIAN_FLAG && (
        <span className="pop-in-view ml-1 text-[12px] italic text-muted" style={{ "--i": items.length } as CSSProperties}>
          ¡como la bandera de Italia!
        </span>
      )}
    </div>
  );
}
