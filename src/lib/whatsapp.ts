import { SITE, type PaymentMethod } from "@/config/site";
import { formatCLP } from "./format";

export type CartItem = {
  /** Identifica la combinación producto + proteína + tamaño + opción. */
  key: string;
  /** "Churrasco Italiano" */
  name: string;
  /** ["Lomo"], ["Pollo", "XL 40 cm"], ["Chacarero"]… */
  details: string[];
  unitPrice: number;
  qty: number;
  note?: string;
  /** Ilustración del producto (solo visual, no va en el mensaje). */
  icon?: string;
};

export type Customer = {
  name: string;
  delivery: "despacho" | "retiro";
  address: string;
  area: string;
  payment: PaymentMethod;
  cashWith: string;
};

export function cartTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
}

/** Mensaje en texto plano, legible en WhatsApp. Función pura. */
export function buildOrderMessage(items: CartItem[], customer: Customer): string {
  const lines = [`*Pedido ${SITE.name}*`, ""];

  for (const i of items) {
    const details = i.details.length ? ` (${i.details.join(", ")})` : "";
    lines.push(`${i.qty}x ${i.name}${details} – ${formatCLP(i.unitPrice * i.qty)}`);
    if (i.note?.trim()) lines.push(`Nota: ${i.note.trim()}`);
  }

  lines.push("", `*Total: ${formatCLP(cartTotal(items))}*`);
  if (customer.delivery === "despacho") lines.push("Despacho: costo por confirmar");

  lines.push("", `Nombre: ${customer.name.trim()}`);
  if (customer.delivery === "despacho") {
    lines.push("Entrega: Despacho a domicilio");
    const address = [customer.address.trim(), customer.area.trim()].filter(Boolean).join(", ");
    lines.push(`Dirección: ${address}`);
  } else {
    lines.push("Entrega: Retiro en el local");
  }

  const cash =
    customer.payment === "Efectivo" && customer.cashWith.trim() ? ` (paga con ${customer.cashWith.trim()})` : "";
  lines.push(`Pago: ${customer.payment}${cash}`);

  return lines.join("\n");
}

/** https://wa.me/<número>?text=<mensaje>. Función pura. */
export function buildWhatsAppUrl(message: string, phone: string = SITE.whatsapp.number): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
