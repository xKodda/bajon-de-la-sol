// Configuración del local. Lo marcado con TODO hay que confirmarlo con Bajón de la Sol.

export const SITE = {
  name: "Bajón de la Sol",
  description:
    "Hamburguesas, vienesas, as, churrascos y papas. Arma tu pedido y envíalo por WhatsApp.",
  // TODO: reemplazar por el dominio real cuando se publique (se usa para la imagen al compartir el link).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  whatsapp: {
    number: "56990891000", // formato internacional, sin "+" ni espacios (sacado de la carta del local)
    label: "+56 9 9089 1000",
  },
  instagram: "bajondelasol_",

  // TODO: confirmar horario real. Si `close` es menor que `open`, cierra después de medianoche.
  hours: { open: "18:00", close: "01:00", label: "Todos los días, 18:00 a 01:00" },

  // TODO: completar con las comunas o sectores donde despachan. Si queda vacío, el cliente
  // escribe su comuna a mano y el local confirma por WhatsApp.
  deliveryAreas: [] as string[],

  // TODO: confirmar medios de pago aceptados.
  payments: ["Efectivo", "Transferencia", "Débito"] as const,
};

export type PaymentMethod = (typeof SITE.payments)[number];
