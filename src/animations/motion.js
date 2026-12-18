import gsap from "gsap";

/**
 * Architecture d'animation GSAP — règles du projet :
 *
 * - Chaque animation de diapositive est créée dans un `gsap.context()`
 *   limité à l'élément racine de la diapositive, puis révoquée au démontage
 *   (`context.revert()`) pour éviter les fuites mémoire avec React StrictMode.
 * - Les éléments animés portent l'attribut `data-animate` : ils sont visibles
 *   par défaut dans le CSS, GSAP ne fait qu'animer leur entrée.
 * - Si l'utilisateur préfère un mouvement réduit, aucune animation n'est jouée.
 */
export function animateSlideEntrance(rootElement, { reducedMotion = false } = {}) {
  if (!rootElement || reducedMotion) return null;

  const context = gsap.context(() => {
    gsap.fromTo(
      "[data-animate]",
      { autoAlpha: 0, y: 16 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.06,
        overwrite: true,
        clearProps: "transform",
      },
    );
  }, rootElement);

  return context;
}
