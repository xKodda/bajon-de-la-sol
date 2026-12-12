import type { Category } from "@/data/menu";
import { formatCLP } from "@/lib/format";
import { FoodIcon } from "./FoodIcon";
import { SectionHeading } from "./MenuSection";
import { toSpec } from "./ProductRow";
import { AddToCart } from "./QuantityStepper";

/**
 * Tarjetas con dibujo, nombre, precio y botón "Agregar" a todo el ancho (bebidas, agregados).
 * Server Component: solo el botón es de cliente. Cuando el producto está en el pedido,
 * la tarjeta se marca con borde y un check (CSS :has, sin JS).
 */
export function DrinkGrid({ category }: { category: Category }) {
  return (
    <section id={category.id} aria-labelledby={`${category.id}-titulo`} className="scroll-mt-16 px-4 pt-8">
      <SectionHeading
        id={category.id}
        title={category.title}
        icon={category.icon}
        count={<span className="font-sans text-[15px] font-medium tracking-normal text-muted">· {category.products.length}</span>}
      />
      {category.hint && <p className="mt-2 max-w-prose text-[14px] leading-snug text-muted">{category.hint}</p>}
      <ul className="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-3">
        {category.products.map((p) => (
          <li
            key={p.id}
            data-tile=""
            className="group flex flex-col rounded-xl bg-surface p-2.5 ring-accent/70 transition-shadow has-[[data-in-cart]]:ring-2"
          >
            {p.icon && (
              <div className="relative mx-auto mt-1 grid size-[76px] place-items-center rounded-full bg-text/[0.06]">
                <span data-food-icon="" className="block size-14 motion-safe:group-hover:animate-wiggle">
                  <FoodIcon name={p.icon} className="size-full" />
                </span>
                {/* Check que aparece con rebote cuando el producto ya está en el pedido. */}
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -top-0.5 grid size-6 scale-0 place-items-center rounded-full bg-success text-bg opacity-0 transition-[scale,opacity] duration-300 ease-[cubic-bezier(.3,1.7,.5,1)] group-has-[[data-in-cart]]:scale-100 group-has-[[data-in-cart]]:opacity-100"
                >
                  <svg viewBox="0 0 20 20" className="size-3.5">
                    <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            )}
            <p className="mt-2 text-center text-[14.5px] font-semibold leading-tight text-text">{p.name}</p>
            <p className="mb-2 mt-0.5 text-center text-[14px] font-semibold text-accent tabular-nums">
              {typeof p.price === "number" && formatCLP(p.price)}
            </p>
            <div className="mt-auto">
              <AddToCart spec={toSpec(p, category)} wide />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
