"use client";

import { PROTEINS, type Protein } from "@/data/menu";
import { cn } from "@/lib/cn";
import { useItemScope, useSectionScope } from "./Scope";

type SegmentOption = { id: string; label: string; detail?: string };

function Segmented({
  label,
  options,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  options: SegmentOption[];
  value: string;
  onChange: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-[10px] bg-surface p-1">
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "flex flex-1 flex-col items-center justify-center rounded-[7px] px-2 font-semibold leading-tight transition-colors",
              compact ? "min-h-9 text-[13px]" : "min-h-10 text-[14px]",
              active ? "bg-text text-bg" : "text-text/75",
            )}
          >
            {o.label}
            {o.detail && <span className={cn("text-[11px] font-medium", active ? "text-bg/70" : "text-muted")}>{o.detail}</span>}
          </button>
        );
      })}
    </div>
  );
}

/** [Carne | Lomo | Pollo]. Usa la selección del producto si la tiene (promos), si no la de la sección. */
export function ProteinSelector({ label, compact }: { label: string; compact?: boolean }) {
  const own = useItemScope();
  const section = useSectionScope();
  const scope = own?.hasProtein ? own : section;
  if (!scope) return null;
  return (
    <Segmented
      label={label}
      options={PROTEINS}
      value={scope.protein}
      onChange={(id) => scope.setProtein(id as Protein)}
      compact={compact}
    />
  );
}

/** [Normal 15 cm | Gigante 25 cm | XL 40 cm], [Unidad | Promo 2x]… */
export function SizeSelector({ label, compact }: { label: string; compact?: boolean }) {
  const section = useSectionScope();
  if (!section?.sizes) return null;
  return (
    <Segmented
      label={label}
      options={section.sizes}
      value={section.sizes[section.sizeIndex].id}
      onChange={(id) => section.setSizeIndex(section.sizes!.findIndex((s) => s.id === id))}
      compact={compact}
    />
  );
}

/** Preparación sin costo (Italiano / Queso / Chacarero…). */
export function OptionPills({ label, values }: { label: string; values: string[] }) {
  const own = useItemScope();
  if (!own) return null;
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
      {values.map((v) => {
        const active = v === own.choice;
        return (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => own.setChoice(v)}
            className={cn(
              "h-8 rounded-full border px-3 text-[13px] font-semibold transition-colors",
              active ? "border-text bg-text text-bg" : "border-line text-text/80",
            )}
          >
            {v}
          </button>
        );
      })}
    </div>
  );
}
