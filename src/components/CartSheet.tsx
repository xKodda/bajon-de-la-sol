"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import disco from "@/assets/preloader/disco.png";
import rayos from "@/assets/preloader/rayos.png";
import { SITE } from "@/config/site";
import { cn } from "@/lib/cn";
import { formatCLP } from "@/lib/format";
import { buildOrderMessage, buildWhatsAppUrl, type CartItem, type Customer } from "@/lib/whatsapp";
import { useCart } from "@/store/cart";
import { FoodIcon, isFoodIcon } from "./FoodIcon";
import { CloseIcon, WhatsAppIcon } from "./icons";
import { QuantityStepper } from "./QuantityStepper";

const CUSTOMER_KEY = "bajondelasol:cliente";
const EMPTY_CUSTOMER: Customer = { name: "", delivery: "despacho", address: "", area: "", payment: "Efectivo", cashWith: "" };
const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
const CLOSE_DRAG_PX = 90;

function loadCustomer(): Customer {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(CUSTOMER_KEY) ?? "null");
    return saved && typeof saved === "object" ? { ...EMPTY_CUSTOMER, ...(saved as Partial<Customer>) } : EMPTY_CUSTOMER;
  } catch {
    return EMPTY_CUSTOMER;
  }
}

export function CartSheet({ onClose }: { onClose: () => void }) {
  const { items, count, total, clear } = useCart();
  // El sheet solo se monta en el navegador (al tocar la barra), nunca en el servidor:
  // leer aquí los datos de la vez anterior no genera diferencias de hidratación.
  const [customer, setCustomer] = useState<Customer>(loadCustomer);
  const [tried, setTried] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [dragY, setDragY] = useState(0);
  const dragStart = useRef<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLInputElement>(null);

  // Diálogo: bloquea el scroll del body, cierra con Esc y atrapa el foco.
  useEffect(() => {
    const panel = panelRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const nodes = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((n) => n.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  // Deslizar hacia abajo desde la manija/título para cerrar.
  const drag = {
    onPointerDown: (e: PointerEvent) => {
      dragStart.current = e.clientY;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent) => {
      if (dragStart.current !== null) setDragY(Math.max(0, e.clientY - dragStart.current));
    },
    onPointerUp: () => {
      if (dragY > CLOSE_DRAG_PX) onClose();
      dragStart.current = null;
      setDragY(0);
    },
  };

  const set = <K extends keyof Customer>(k: K, v: Customer[K]) => setCustomer((c) => ({ ...c, [k]: v }));
  const errors = {
    name: customer.name.trim() ? "" : "Escribe tu nombre",
    address: customer.delivery === "despacho" && !customer.address.trim() ? "Escribe la dirección" : "",
  };

  function send() {
    setTried(true);
    if (errors.name || errors.address) {
      const target = errors.name ? nameRef.current : addressRef.current;
      target?.scrollIntoView({ block: "center" });
      target?.focus({ preventScroll: true });
      return;
    }
    try {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // no se recuerdan los datos, pero el pedido sale igual
    }
    const url = buildWhatsAppUrl(buildOrderMessage(items, customer));
    setSentUrl(url);
    // Con "noopener" window.open siempre devuelve null; se corta el opener a mano.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // ventana emergente bloqueada
  }

  let body: ReactNode;
  let footer: ReactNode = null;

  if (sentUrl) {
    body = (
      <div className="py-6">
        {/* El sol del logo celebra el pedido. */}
        <div aria-hidden="true" className="relative mx-auto mb-4 size-24 motion-safe:animate-disc-in">
          <Image src={rayos} alt="" fill sizes="96px" className="motion-safe:animate-sun-spin" />
          <Image src={disco} alt="" fill sizes="96px" />
        </div>
        <p className="text-[17px] font-semibold">Tu pedido quedó escrito en WhatsApp.</p>
        <p className="mt-1 text-[15px] text-muted">
          Solo falta tocar enviar en el chat. El local te confirma el pedido y el tiempo de entrega.
        </p>
        <div className="mt-6 space-y-2">
          <a href={sentUrl} target="_blank" rel="noopener noreferrer" className={btn.primary}>
            <WhatsAppIcon /> Abrir WhatsApp de nuevo
          </a>
          <button
            type="button"
            onClick={() => {
              clear();
              onClose();
            }}
            className={btn.secondary}
          >
            Vaciar y hacer otro pedido
          </button>
        </div>
      </div>
    );
  } else if (items.length === 0) {
    body = (
      <div className="py-10 text-center">
        <p className="text-[15px] text-muted">Tu pedido está vacío.</p>
        <button type="button" onClick={onClose} className={cn(btn.secondary, "mt-4")}>
          Volver a la carta
        </button>
      </div>
    );
  } else {
    body = (
      <>
        <ul className="divide-y divide-line">
          {items.map((i) => (
            <CartRow key={i.key} item={i} />
          ))}
        </ul>

        <div className="mt-6 space-y-4 border-t border-line pt-5">
          <Choice
            label="Tipo de entrega"
            value={customer.delivery}
            onChange={(v) => set("delivery", v)}
            options={[
              { id: "despacho", label: "Despacho" },
              { id: "retiro", label: "Retiro en local" },
            ]}
          />
          <Field label="Nombre" error={tried ? errors.name : ""}>
            <input ref={nameRef} value={customer.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={inputCls} />
          </Field>
          {customer.delivery === "despacho" && (
            <>
              <Field label="Dirección" error={tried ? errors.address : ""}>
                <input
                  ref={addressRef}
                  value={customer.address}
                  onChange={(e) => set("address", e.target.value)}
                  autoComplete="street-address"
                  placeholder="Calle, número, depto."
                  className={inputCls}
                />
              </Field>
              <Field label="Comuna o sector">
                {SITE.deliveryAreas.length ? (
                  <select value={customer.area} onChange={(e) => set("area", e.target.value)} className={inputCls}>
                    <option value="">Elige tu comuna</option>
                    {SITE.deliveryAreas.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                ) : (
                  <input value={customer.area} onChange={(e) => set("area", e.target.value)} autoComplete="address-level2" className={inputCls} />
                )}
              </Field>
            </>
          )}
          <Choice
            label="Pago"
            value={customer.payment}
            onChange={(v) => set("payment", v)}
            options={SITE.payments.map((p) => ({ id: p, label: p }))}
          />
          {customer.payment === "Efectivo" && (
            <Field label="¿Con cuánto pagas? (opcional)">
              <input value={customer.cashWith} onChange={(e) => set("cashWith", e.target.value)} inputMode="numeric" placeholder="$20.000" className={inputCls} />
            </Field>
          )}
        </div>
      </>
    );
    footer = (
      <div className="border-t border-line px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-[14px] text-muted">
            {count} {count === 1 ? "producto" : "productos"}
            {customer.delivery === "despacho" && " + despacho"}
          </span>
          <span className="text-[20px] font-bold tabular-nums">{formatCLP(total)}</span>
        </div>
        <button type="button" onClick={send} className={btn.primary}>
          <WhatsAppIcon /> Enviar pedido por WhatsApp
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/60 motion-safe:animate-fade" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pedido-titulo"
        tabIndex={-1}
        style={dragY ? { transform: `translateY(${dragY}px)` } : undefined}
        className="relative flex max-h-[92dvh] w-full max-w-[480px] flex-col rounded-t-2xl bg-surface text-text outline-none motion-safe:animate-sheet"
      >
        <div {...drag} className="touch-none select-none px-4 pb-2 pt-2">
          <div aria-hidden="true" className="mx-auto mb-2 h-1 w-10 rounded-full bg-line" />
          <div className="flex items-center justify-between">
            <h2 id="pedido-titulo" className="font-display text-[28px] uppercase leading-none">
              Tu pedido
            </h2>
            <button type="button" onClick={onClose} aria-label="Cerrar pedido" className="grid size-11 place-items-center rounded-full text-muted">
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4">{body}</div>
        {footer}
      </div>
    </div>
  );
}

function CartRow({ item }: { item: CartItem }) {
  const { add, setQty, setNote } = useCart();
  const [noteOpen, setNoteOpen] = useState(!!item.note);
  return (
    <li className="py-3">
      <div className="flex items-center gap-3">
        {isFoodIcon(item.icon) && (
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-text/[0.06]">
            <FoodIcon name={item.icon} className="size-8" />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold leading-tight">{item.name}</p>
          {item.details.length > 0 && <p className="mt-0.5 text-[13px] text-muted">{item.details.join(" · ")}</p>}
          <p className="mt-0.5 text-[14px] font-semibold text-accent tabular-nums">{formatCLP(item.unitPrice * item.qty)}</p>
        </div>
        <QuantityStepper
          qty={item.qty}
          label={item.name}
          onIncrement={() => add(item)}
          onDecrement={() => setQty(item.key, item.qty - 1)}
        />
      </div>
      {noteOpen ? (
        <input
          value={item.note ?? ""}
          onChange={(e) => setNote(item.key, e.target.value)}
          placeholder="Ej: sin mayo, bien cocido"
          aria-label={`Nota para ${item.name}`}
          className={cn(inputCls, "mt-2 h-10 text-[14px]")}
          autoFocus={!item.note}
        />
      ) : (
        <button type="button" onClick={() => setNoteOpen(true)} className="mt-1 h-8 text-[13px] font-semibold text-muted underline underline-offset-2">
          Agregar nota
        </button>
      )}
    </li>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {children}
      {error && <span className="mt-1 block text-[13px] font-semibold text-danger">{error}</span>}
    </label>
  );
}

function Choice<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: string }[];
}) {
  return (
    <div>
      <span className={labelCls}>{label}</span>
      <div role="radiogroup" aria-label={label} className="flex rounded-[10px] bg-bg p-1">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={o.id === value}
            onClick={() => onChange(o.id)}
            className={cn(
              "min-h-10 flex-1 rounded-[7px] px-2 text-[14px] font-semibold transition-colors",
              o.id === value ? "bg-text text-bg" : "text-text/75",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const labelCls = "mb-1.5 block text-[13px] font-semibold text-muted";
const inputCls =
  "h-12 w-full rounded-[10px] border border-line bg-bg px-3 text-[16px] text-text placeholder:text-muted/70 focus:border-accent focus:outline-none";
const btn = {
  primary: "flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-accent text-[16px] font-bold text-bg active:opacity-90",
  secondary: "flex h-12 w-full items-center justify-center rounded-[10px] border border-line px-5 text-[15px] font-semibold text-text",
};

