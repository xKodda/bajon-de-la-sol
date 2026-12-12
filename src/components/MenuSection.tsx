import { countByProtein, type Category } from "@/data/menu";
import { FoodIcon, type FoodIconName } from "./FoodIcon";
import { ProductRow } from "./ProductRow";
import { ProteinSelector, SizeSelector } from "./ProteinSelector";
import { SectionCount, SectionScope } from "./Scope";

export function SectionHeading({
  id,
  title,
  count,
  icon,
}: {
  id: string;
  title: string;
  count: React.ReactNode;
  icon?: FoodIconName;
}) {
  return (
    <h2
      id={`${id}-titulo`}
      className="group/heading flex items-baseline gap-2 font-display text-[clamp(2rem,9vw,2.5rem)] uppercase leading-none tracking-[0.01em] text-text"
    >
      {icon && (
        <span className="pop-in-view block size-9 self-center">
          <FoodIcon name={icon} className="size-full motion-safe:group-hover/heading:animate-wiggle" />
        </span>
      )}
      {title}
      {count}
    </h2>
  );
}

/** Sección de lista (Server Component) con selector de proteína y/o tamaño opcional. */
export function MenuSection({ category }: { category: Category }) {
  const name = category.title.toLowerCase();
  const twoSelectors = category.hasProteinSelector && category.sizes;

  return (
    <section id={category.id} aria-labelledby={`${category.id}-titulo`} className="scroll-mt-16 pt-8">
      <SectionScope hasProtein={category.hasProteinSelector} sizes={category.sizes}>
        <div className="px-4">
          <SectionHeading
            id={category.id}
            title={category.title}
            icon={category.icon}
            count={<SectionCount counts={countByProtein(category)} />}
          />
          {(category.hasProteinSelector || category.sizes) && (
            <div className="mt-3 space-y-2 md:flex md:gap-2 md:space-y-0 [&>*]:md:flex-1">
              {category.hasProteinSelector && <ProteinSelector label={`Proteína de ${name}`} />}
              {category.sizes && <SizeSelector label={`Tamaño de ${name}`} compact={!!twoSelectors} />}
            </div>
          )}
        </div>
        <ul className="mt-1 px-4 md:grid md:grid-cols-2 md:gap-x-8">
          {category.products.map((p) => (
            <ProductRow key={p.id} product={p} category={category} />
          ))}
        </ul>
      </SectionScope>
    </section>
  );
}
