import { INGREDIENT_LABELS, type FoodIconName } from "@/components/FoodIcon";

export const ingredientLabel = (name: FoodIconName) => INGREDIENT_LABELS[name] ?? name;

/** "Sin mayo", "Sin mayo ni palta", "Sin tomate, mayo ni palta". Vacío si no se quitó nada. */
export function withoutLabel(names: FoodIconName[]): string {
  const l = names.map((n) => ingredientLabel(n).toLowerCase());
  if (l.length === 0) return "";
  return `Sin ${l.length === 1 ? l[0] : `${l.slice(0, -1).join(", ")} ni ${l.at(-1)}`}`;
}
