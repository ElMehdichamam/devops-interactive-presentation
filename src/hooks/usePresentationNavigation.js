import { useCallback, useEffect, useRef, useState } from "react";

/**
 * État de navigation de la présentation.
 *
 * - L'index courant est synchronisé avec le hash de l'URL (`#/docker-1`),
 *   ce qui permet les liens directs et les boutons précédent/suivant du navigateur.
 * - `directionRef` mémorise le sens de navigation pour piloter les transitions GSAP.
 */
export function usePresentationNavigation(slides) {
  const total = slides.length;

  const indexFromHash = useCallback(() => {
    if (typeof window === "undefined") return 0;
    const id = window.location.hash.replace(/^#\/?/, "");
    const found = slides.findIndex((slide) => slide.id === id);
    return found >= 0 ? found : 0;
  }, [slides]);

  const [index, setIndex] = useState(indexFromHash);
  const directionRef = useRef(1);

  // Navigation par les boutons précédent/suivant du navigateur ou un lien externe
  useEffect(() => {
    const onHashChange = () => {
      setIndex((current) => {
        const next = indexFromHash();
        directionRef.current = next >= current ? 1 : -1;
        return next;
      });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [indexFromHash]);

  // Écriture du hash sans déclencher « hashchange » (replaceState)
  useEffect(() => {
    const slide = slides[index];
    if (slide) {
      window.history.replaceState(null, "", `#/${slide.id}`);
    }
  }, [index, slides]);

  const goTo = useCallback(
    (target) => {
      const clamped = Math.min(Math.max(target, 0), total - 1);
      setIndex((current) => {
        directionRef.current = clamped >= current ? 1 : -1;
        return clamped;
      });
    },
    [total],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const previous = useCallback(() => goTo(index - 1), [goTo, index]);

  return {
    index,
    total,
    slide: slides[index],
    directionRef,
    goTo,
    next,
    previous,
    isFirst: index === 0,
    isLast: index === total - 1,
  };
}
