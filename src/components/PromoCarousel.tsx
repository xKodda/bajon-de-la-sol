import Image from "next/image";
import { PROMO_IMAGES } from "@/assets/promos";
import type { Category, Product } from "@/data/menu";
import { SectionHeading } from "./MenuSection";
import { toSpec } from "./ProductRow";
import { OptionPills, ProteinSelector } from "./ProteinSelector";
import { AddToCart } from "./QuantityStepper";
import { ItemScope, ScopedPrice } from "./Scope";

/** Carrusel horizontal de promos (Server Component). Única sección con foto grande. */
export function PromoCarousel({ category }: { category: Category }) {
  return (
    <section id={category.id} aria-labelledby={`${category.id}-titulo`} className="scroll-mt-16 pt-6">
      <div className="px-4">
        <SectionHeading
          id={category.id}
          title={category.title}
          count={<span className="font-sans text-[15px] font-medium tracking-normal text-muted">· {category.products.length}</span>}
        />
      </div>
      <ul className="scrollbar-none mt-3 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
        {category.products.map((p, i) => (
          <PromoCard key={p.id} product={p} category={category} first={i === 0} />
        ))}
      </ul>
    </section>
  );
}

function PromoCard({ product, category, first }: { product: Product; category: Category; first: boolean }) {
  const spec = toSpec(product, category);
  const image = product.image ? PROMO_IMAGES[product.image] : undefined;

  return (
    <li className="flex w-[80%] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-surface">
      <ItemScope hasProtein={!!product.prices} options={product.options?.values}>
        {image && (
          <div className="relative aspect-[16/9] w-full bg-line">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 340px, 80vw"
              placeholder="blur"
              className="object-cover"
              // `priority` está obsoleto en Next 16: preload + fetchPriority hacen lo mismo.
              {...(first ? { preload: true, fetchPriority: "high" as const } : { loading: "lazy" as const })}
            />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-2 p-3">
          <div>
            <h3 className="text-[16px] font-semibold leading-tight text-text">{product.name}</h3>
            {product.description && <p className="mt-0.5 text-[13.5px] leading-snug text-muted">{product.description}</p>}
          </div>
          {product.prices && <ProteinSelector label={`Proteína de ${product.name}`} compact />}
          {product.options && (
            <OptionPills label={`${product.options.label} de ${product.name}`} values={product.options.values} />
          )}
          <div className="mt-auto flex items-center justify-between pt-1">
            <ScopedPrice spec={spec} className="text-[17px] font-bold text-accent tabular-nums" />
            <AddToCart spec={spec} />
          </div>
        </div>
      </ItemScope>
    </li>
  );
}
