"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import disco from "@/assets/preloader/disco.png";
import rayos from "@/assets/preloader/rayos.png";
import { cn } from "@/lib/cn";

/** Tiempo mínimo en pantalla, contado desde que empezó a cargar la página. */
const MIN_VISIBLE_MS = 1000;
/** Debe coincidir con duration-300 de la transición de salida. */
const FADE_MS = 300;

/**
 * Preloader de marca: el sol del logo con los rayos girando.
 * Se muestra al menos MIN_VISIBLE_MS; si la carga tarda más, espera al evento `load`.
 * Se renderiza en el servidor (aparece desde el primer pintado) y si el JS fallara,
 * la clase `preloader-failsafe` lo oculta igual a los 5 s.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"visible" | "leaving" | "gone">("visible");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    const hide = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
      timers.push(
        setTimeout(() => {
          setPhase("leaving");
          timers.push(setTimeout(() => setPhase("gone"), FADE_MS));
        }, wait),
      );
    };

    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });

    return () => {
      window.removeEventListener("load", hide);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      role="status"
      aria-label="Cargando la carta"
      className={cn(
        "preloader-failsafe fixed inset-0 z-[100] grid place-items-center bg-bg transition-opacity duration-300",
        phase === "leaving" && "pointer-events-none opacity-0",
      )}
    >
      <div className="relative size-40 motion-safe:animate-disc-in">
        {/* Sin fetchPriority alta: son livianas y así no le quitan ancho de banda a la foto de la primera promo. */}
        <Image src={rayos} alt="" fill sizes="160px" loading="eager" className="motion-safe:animate-sun-spin" />
        <Image src={disco} alt="" fill sizes="160px" loading="eager" />
      </div>
    </div>
  );
}
