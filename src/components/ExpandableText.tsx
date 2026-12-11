"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Nombre + precio en una línea y descripción truncada que se expande al tocar. */
export function ExpandableText({
  title,
  badge,
  price,
  description,
}: {
  title: string;
  badge?: ReactNode;
  price: ReactNode;
  description?: string;
}) {
  const [open, setOpen] = useState(false);

  const head = (
    <span className="flex items-baseline gap-2">
      <span className="truncate text-[16px] font-semibold text-text">{title}</span>
      {badge}
      <span className="ml-auto shrink-0 pl-1">{price}</span>
    </span>
  );

  if (!description) return <div>{head}</div>;

  return (
    <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="block w-full text-left">
      {head}
      <span className={cn("mt-0.5 block text-[13.5px] leading-snug text-muted", !open && "truncate")}>{description}</span>
    </button>
  );
}
