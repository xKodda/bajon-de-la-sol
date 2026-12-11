"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** Chips sticky con scroll-spy. */
export function CategoryNav({ categories }: { categories: { id: string; title: string }[] }) {
  const [active, setActive] = useState(categories[0]?.id);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      // Franja delgada bajo la barra: la sección que la cruza es la activa.
      { rootMargin: "-64px 0px -70% 0px" },
    );
    for (const c of categories) {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [categories]);

  useEffect(() => {
    const nav = navRef.current;
    const chip = nav?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    if (!nav || !chip) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nav.scrollTo({ left: chip.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav aria-label="Categorías" className="sticky top-0 z-30 border-b border-line bg-bg">
      <div ref={navRef} className="scrollbar-none flex gap-2 overflow-x-auto px-4 py-2.5">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            data-cat={c.id}
            aria-current={active === c.id ? "true" : undefined}
            className={cn(
              "flex h-9 shrink-0 items-center rounded-full px-3.5 text-[14px] font-semibold transition-colors",
              active === c.id ? "bg-accent text-bg" : "border border-line text-text/85",
            )}
          >
            {c.title}
          </a>
        ))}
      </div>
    </nav>
  );
}
