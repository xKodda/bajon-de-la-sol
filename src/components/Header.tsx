import Image from "next/image";
import { SITE } from "@/config/site";
import { InfoPanel } from "./InfoPanel";
import { OpenStatus } from "./OpenStatus";

/** Header compacto (≤ 72 px). Server Component con dos piezas de cliente. */
export function Header() {
  return (
    <InfoPanel
      brand={
        <>
          <Image
            src="/logo.png"
            alt=""
            width={44}
            height={45}
            preload
            className="size-11 shrink-0 motion-safe:animate-sun"
          />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-[26px] uppercase leading-none tracking-[0.01em] text-text">{SITE.name}</h1>
            <OpenStatus />
          </div>
        </>
      }
    />
  );
}
