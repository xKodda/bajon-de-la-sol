"use client";

import { useSyncExternalStore } from "react";
import { SITE } from "@/config/site";

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export function isOpenAt(date: Date): boolean {
  const now = date.getHours() * 60 + date.getMinutes();
  const open = toMinutes(SITE.hours.open);
  const close = toMinutes(SITE.hours.close);
  return close > open ? now >= open && now < close : now >= open || now < close;
}

function subscribe(onChange: () => void) {
  const t = setInterval(onChange, 30_000);
  return () => clearInterval(t);
}

/** true/false en el navegador; null en el servidor (evita diferencias de hidratación). */
export function useIsOpen(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, () => isOpenAt(new Date()), () => null);
}
