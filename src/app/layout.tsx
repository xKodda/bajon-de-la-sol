import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Figtree } from "next/font/google";
import { Preloader } from "@/components/Preloader";
import { SITE } from "@/config/site";
import "./globals.css";

// next/font descarga las fuentes en el build y las sirve desde el mismo dominio,
// con display: swap y sin <link> a Google Fonts.
const display = Bebas_Neue({ variable: "--font-bebas", weight: "400", subsets: ["latin"], display: "swap" });
const body = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });

const title = `${SITE.name} · Carta y pedidos por WhatsApp`;

// La imagen para compartir sale de app/opengraph-image.png (logo sobre el fondo de la carta).
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  openGraph: {
    title,
    description: SITE.description,
    siteName: SITE.name,
    locale: "es_CL",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1b130d", // igual a --color-bg
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-dvh bg-bg font-sans text-text">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
