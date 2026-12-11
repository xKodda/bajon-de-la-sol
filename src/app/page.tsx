import { CartBar } from "@/components/CartBar";
import { CategoryNav } from "@/components/CategoryNav";
import { DrinkGrid } from "@/components/DrinkGrid";
import { Header } from "@/components/Header";
import { MenuSection } from "@/components/MenuSection";
import { PromoCarousel } from "@/components/PromoCarousel";
import { SITE } from "@/config/site";
import { MENU, type Category } from "@/data/menu";
import { CartProvider } from "@/store/cart";


function CategoryBlock({ category }: { category: Category }) {
  switch (category.layout) {
    case "carousel":
      return <PromoCarousel category={category} />;
    case "grid":
      return <DrinkGrid category={category} />;
    default:
      return <MenuSection category={category} />;
  }
}

export default function Home() {
  return (
    <CartProvider>
      <div className="mx-auto w-full max-w-[480px] pb-28 md:max-w-3xl">
        <Header />
        <CategoryNav categories={MENU.map(({ id, title }) => ({ id, title }))} />
        <main>
          {MENU.map((c) => (
            <CategoryBlock key={c.id} category={c} />
          ))}
        </main>
        <footer className="mt-10 space-y-1 px-4 text-[13px] text-muted">
          <p>Precios en pesos chilenos, sujetos a disponibilidad.</p>
          <p>
            <a
              href={`https://www.instagram.com/${SITE.instagram}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              @{SITE.instagram}
            </a>
          </p>
        </footer>
      </div>
      <CartBar />
    </CartProvider>
  );
}
