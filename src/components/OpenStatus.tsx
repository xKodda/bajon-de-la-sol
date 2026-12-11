"use client";

import { cn } from "@/lib/cn";
import { useIsOpen } from "@/lib/useIsOpen";

/** "● Abierto · Despacho a domicilio" según el horario de config/site.ts. */
export function OpenStatus() {
  const open = useIsOpen();
  return (
    <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
      <span aria-hidden="true" className={cn("size-2 rounded-full", open ? "bg-success" : "bg-muted/60")} />
      {open === null ? "Despacho a domicilio" : `${open ? "Abierto" : "Cerrado"} · Despacho a domicilio`}
    </p>
  );
}
