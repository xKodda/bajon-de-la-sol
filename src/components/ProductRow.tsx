import { COACH_PRODUCT_ID, type Category, type Product } from "@/data/menu";
import type { ItemSpec } from "@/lib/pricing";
import { ExpandableText } from "./ExpandableText";
import { IngredientIcons } from "./IngredientIcons";
import { OptionPills } from "./ProteinSelector";
import { AddToCart } from "./QuantityStepper";
import { AvailableOnly, ItemScope, ScopedPrice } from "./Scope";

export function toSpec(product: Product, category: Category): ItemSpec {
  return {
    id: product.id,
    orderName: category.namePrefix ? `${category.namePrefix} ${product.name}` : product.name,
    price: product.price,
    prices: product.prices,
    options: product.options,
    icon: product.icon ?? category.icon,
  };
}

const BADGE_TEXT = { popular: "Popular", nuevo: "Nuevo" } as const;

export function Badge({ kind }: { kind: keyof typeof BADGE_TEXT }) {
  return (
    <span className="shrink-0 rounded-[4px] border border-line px-1.5 py-px text-[10.5px] font-semibold uppercase tracking-wider text-muted">
      {BADGE_TEXT[kind]}
    </span>
  );
}

/** Fila de producto (Server Component). Solo el precio, las opciones y el botón son de cliente. */
export function ProductRow({ product, category }: { product: Product; category: Category }) {
  const spec = toSpec(product, category);

  return (
    <AvailableOnly spec={spec}>
      <li className="border-b border-line">
        <ItemScope options={product.options?.values}>
          <div className="flex min-h-[68px] items-center gap-3 py-2.5">
            <div className="min-w-0 flex-1">
              <ExpandableText
                title={product.name}
                badge={product.badge && <Badge kind={product.badge} />}
                price={<ScopedPrice spec={spec} className="text-[15px] font-semibold text-accent tabular-nums" />}
                description={product.description}
              />
              {product.ingredients && product.ingredients.length > 0 && (
                <IngredientIcons
                  items={product.ingredients}
                  fixed={product.fixed}
                  productName={product.name}
                  coach={product.id === COACH_PRODUCT_ID}
                />
              )}
              {product.options && (
                <div className="mt-2">
                  <OptionPills label={`${product.options.label} de ${product.name}`} values={product.options.values} />
                </div>
              )}
            </div>
            <AddToCart spec={spec} />
          </div>
        </ItemScope>
      </li>
    </AvailableOnly>
  );
}
