import type { Category } from "@/data/menu";
import { formatCLP } from "@/lib/format";
import { SectionHeading } from "./MenuSection";
import { toSpec } from "./ProductRow";
import { AddToCart } from "./QuantityStepper";

/** Grilla compacta de 2 columnas (bebidas, agregados). Server Component. */
export function DrinkGrid({ category }: { category: Category }) {
  const count = category.products.length;
  return (
    <section id={category.id} aria-labelledby={`${category.id}-titulo`} className="scroll-mt-16 px-4 pt-8">
      <SectionHeading
        id={category.id}
        title={category.title}
        count={<span className="font-sans text-[15px] font-medium tracking-normal text-muted">· {count}</span>}
      />
      <ul className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-3">
        {category.products.map((p) => (
          <li key={p.id} className="flex min-h-[76px] items-center gap-2 bg-bg py-2.5 pl-3 pr-2">
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-semibold leading-tight text-text">{p.name}</p>
              <p className="mt-1 text-[14px] font-semibold text-accent tabular-nums">
                {typeof p.price === "number" && formatCLP(p.price)}
              </p>
            </div>
            <AddToCart spec={toSpec(p, category)} />
          </li>
        ))}
        {/* Rellena la última celda para que la grilla no quede con un hueco de otro color. */}
        {count % 2 === 1 && <li aria-hidden="true" className="bg-bg md:hidden" />}
        {count % 3 !== 0 &&
          Array.from({ length: 3 - (count % 3) }, (_, i) => (
            <li key={`r${i}`} aria-hidden="true" className="hidden bg-bg md:block" />
          ))}
      </ul>
    </section>
  );
}
