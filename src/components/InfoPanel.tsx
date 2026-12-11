"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { SITE } from "@/config/site";
import { CloseIcon, InfoIcon, WhatsAppIcon } from "./icons";

const KEY = "bajondelasol:info-cerrada";
const listeners = new Set<() => void>();

function readClosed(): boolean {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

function writeClosed(closed: boolean) {
  try {
    if (closed) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {
    // sin almacenamiento: el aviso vuelve a aparecer en la próxima visita
  }
  listeners.forEach((l) => l());
}

/** Fila del header con el botón de info + bloque descartable (horario, despacho, pagos). */
export function InfoPanel({ brand }: { brand: ReactNode }) {
  const closed = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
    readClosed,
    () => false,
  );

  return (
    <>
      <header className="flex h-[72px] items-center gap-3 px-4">
        {brand}
        <button
          type="button"
          onClick={() => writeClosed(!closed)}
          aria-label="Horario, despacho y medios de pago"
          aria-expanded={!closed}
          aria-controls="info-local"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-text"
        >
          <InfoIcon />
        </button>
      </header>

      {!closed && (
        <div id="info-local" className="mx-4 mb-1 flex gap-3 rounded-[10px] border border-line px-3 py-2.5 text-[13px] leading-relaxed">
          <dl className="grid min-w-0 flex-1 grid-cols-[auto_1fr] gap-x-3">
            <dt className="text-muted">Horario</dt>
            <dd>{SITE.hours.label}</dd>
            <dt className="text-muted">Despacho</dt>
            <dd>{SITE.deliveryAreas.length ? SITE.deliveryAreas.join(", ") : "Consulta tu sector por WhatsApp"}</dd>
            <dt className="text-muted">Pago</dt>
            <dd>{SITE.payments.join(", ")}</dd>
            <dt className="text-muted">WhatsApp</dt>
            <dd>
              <a
                href={`https://wa.me/${SITE.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-2"
              >
                <WhatsAppIcon className="size-3.5" /> {SITE.whatsapp.label}
              </a>
            </dd>
          </dl>
          <button
            type="button"
            onClick={() => writeClosed(true)}
            aria-label="Ocultar información"
            className="-mr-1 -mt-1 grid size-9 shrink-0 place-items-center text-muted"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>
      )}
    </>
  );
}
