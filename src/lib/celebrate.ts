// Pequeñas animaciones al agregar un producto. Son imperativas (Web Animations API) para no
// re-renderizar la carta: se disparan desde el botón y no dejan nada en el DOM al terminar.

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Distancia desde el borde inferior hasta el centro de la barra "Ver pedido". */
const CART_BAR_Y = 40;

export function celebrateAdd(from: HTMLElement) {
  if (prefersReducedMotion() || !from.animate) return;
  floatPlusOne(from);
  const icon = from.closest("[data-tile]")?.querySelector<HTMLElement>("[data-food-icon]");
  if (icon) {
    hop(icon);
    flyToCart(icon);
  }
}

/** Un "+1" que sube y se desvanece sobre el botón. */
function floatPlusOne(from: HTMLElement) {
  const r = from.getBoundingClientRect();
  const el = document.createElement("span");
  el.textContent = "+1";
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, {
    position: "fixed",
    left: `${r.left + r.width / 2}px`,
    top: `${r.top - 4}px`,
    zIndex: "60",
    pointerEvents: "none",
    font: "700 15px var(--font-sans)",
    color: "var(--color-accent)",
  });
  document.body.append(el);
  el.animate(
    [
      { transform: "translate(-50%, 0) scale(.6)", opacity: 0 },
      { transform: "translate(-50%, -14px) scale(1.15)", opacity: 1, offset: 0.3 },
      { transform: "translate(-50%, -32px) scale(1)", opacity: 0 },
    ],
    { duration: 700, easing: "cubic-bezier(.2,.8,.3,1)" },
  ).onfinish = () => el.remove();
}

/** El dibujo da un saltito de alegría. */
function hop(icon: HTMLElement) {
  icon.animate(
    [
      { transform: "none" },
      { transform: "translateY(-9px) rotate(-8deg) scale(1.1)", offset: 0.35 },
      { transform: "translateY(0) rotate(4deg) scale(.95)", offset: 0.7 },
      { transform: "none" },
    ],
    { duration: 520, easing: "ease-out" },
  );
}

/** Una copia del dibujo vuela en arco hasta la barra del pedido, que lo "recibe". */
function flyToCart(icon: HTMLElement) {
  const r = icon.getBoundingClientRect();
  const dx = window.innerWidth / 2 - (r.left + r.width / 2);
  const dy = window.innerHeight - CART_BAR_Y - (r.top + r.height / 2);

  // Eje X lineal y eje Y con aceleración: juntos dibujan una parábola.
  const outer = document.createElement("div");
  const inner = icon.cloneNode(true) as HTMLElement;
  inner.removeAttribute("data-food-icon");
  outer.setAttribute("aria-hidden", "true");
  Object.assign(outer.style, {
    position: "fixed",
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    zIndex: "60",
    pointerEvents: "none",
  });
  Object.assign(inner.style, { width: "100%", height: "100%" });
  outer.append(inner);
  document.body.append(outer);

  const duration = 680;
  outer.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], { duration, easing: "linear" });
  inner
    .animate(
      [
        { transform: "translateY(0) scale(1) rotate(0)", opacity: 1 },
        { transform: `translateY(${dy}px) scale(.35) rotate(-200deg)`, opacity: 0.5 },
      ],
      { duration, easing: "cubic-bezier(.45,-0.55,.75,.6)" },
    )
    .onfinish = () => {
    outer.remove();
    document.querySelector<HTMLElement>("[data-cart-bar]")?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.04, .94)" }, { transform: "scale(1)" }],
      { duration: 260, easing: "ease-out" },
    );
  };
}
