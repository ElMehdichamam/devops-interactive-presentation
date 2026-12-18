import { afterEach } from "@jest/globals";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom";

// Démontage du DOM entre chaque test (pas d'auto-cleanup sans globals Jest).
afterEach(() => {
  cleanup();
});

// jsdom n'implémente pas Element.prototype.scrollTo, utilisé par le shell
// pour revenir en haut de la zone de diapositive à chaque navigation.
if (typeof Element !== "undefined" && !Element.prototype.scrollTo) {
  Element.prototype.scrollTo = () => {};
}

// jsdom n'implémente pas window.matchMedia, utilisé par
// usePrefersReducedMotion : on fournit un stub « aucun mouvement réduit ».
if (typeof window !== "undefined" && !window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}
