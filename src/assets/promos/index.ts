import type { StaticImageData } from "next/image";
import as from "./as.png";
import churrascos from "./churrascos.png";
import completos from "./completos.png";
import hamburguesas from "./hamburguesas.png";
import promociones from "./promociones.png";
import vienesas from "./vienesas.png";

// Fotos reales del local, recortadas de su carta. Importadas de forma estática
// para que next/image genere el placeholder borroso y las dimensiones (sin CLS).
export const PROMO_IMAGES: Record<string, { src: StaticImageData; alt: string }> = {
  as: { src: as, alt: "Churrascos en pan con queso y palta" },
  churrascos: { src: churrascos, alt: "Churrasco pobretón con huevo frito y papas fritas" },
  completos: { src: completos, alt: "Vienesas con palta y mayo" },
  hamburguesas: { src: hamburguesas, alt: "Hamburguesas del local" },
  promociones: { src: promociones, alt: "Bebida, papas fritas, completos y hamburguesa" },
  vienesas: { src: vienesas, alt: "Completos italianos" },
};
