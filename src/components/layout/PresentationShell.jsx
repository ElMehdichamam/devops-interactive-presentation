import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { List } from "lucide-react";
import { SECTIONS, getSection } from "../../data/sections.js";
import { usePresentationNavigation } from "../../hooks/usePresentationNavigation.js";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";
import { animateSlideEntrance } from "../../animations/motion.js";
import { PlaceholderSlide } from "../ui/PlaceholderSlide.jsx";
import { Sommaire } from "../navigation/Sommaire.jsx";
import { Controls } from "../navigation/Controls.jsx";

/**
 * Shell de présentation plein écran.
 * Responsabilités : navigation clavier/boutons, progression, sommaire,
 * couleur d'accent de la section courante, transitions GSAP des diapositives.
 */
export function PresentationShell({ slides }) {
  const navigation = usePresentationNavigation(slides);
  const { index, total, slide, goTo, next, previous, isFirst, isLast } =
    navigation;
  const reducedMotion = usePrefersReducedMotion();

  const [sommaireOpen, setSommaireOpen] = useState(false);
  const slideZoneRef = useRef(null);
  const slideRootRef = useRef(null);

  const section = slide?.sectionId ? getSection(slide.sectionId) : null;
  const accent = section?.accent ?? slide?.accent ?? "#38bdf8";
  const progressPercent = total > 1 ? (index / (total - 1)) * 100 : 100;

  // Accent de la diapositive courante, propagé à tout le shell via CSS
  useEffect(() => {
    const root = slideRootRef.current;
    if (!root) return;
    root.style.setProperty("--accent", accent);
    root.style.setProperty(
      "--accent-fond",
      `${accent}24`, // hexadécimal alpha ≈ 14 %
    );
  }, [accent]);

  // Transition d'entrée GSAP à chaque changement de diapositive.
  // Le contexte est révoqué au démontage pour éviter toute fuite mémoire.
  useLayoutEffect(() => {
    slideZoneRef.current?.scrollTo({ top: 0 });
    const context = animateSlideEntrance(slideRootRef.current, {
      reducedMotion,
    });
    return () => context?.revert();
  }, [index, reducedMotion]);

  // Navigation clavier : flèches, espace, page haut/bas, début/fin, sommaire
  useEffect(() => {
    function onKeyDown(event) {
      const target = event.target;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target.isContentEditable;
      if (isEditable) return;

      if (event.key === "Escape") {
        setSommaireOpen(false);
        return;
      }
      if (sommaireOpen) return;

      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          event.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          event.preventDefault();
          previous();
          break;
        case "Home":
          event.preventDefault();
          goTo(0);
          break;
        case "End":
          event.preventDefault();
          goTo(total - 1);
          break;
        case "s":
        case "S":
          setSommaireOpen(true);
          break;
        default:
          break;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, next, previous, sommaireOpen, total]);

  // Entrées du sommaire : couverture + première diapositive de chaque section
  const sommaireItems = useMemo(() => {
    const items = [
      {
        id: "couverture",
        titre: "Couverture",
        description: "Objectifs de la présentation et point de départ.",
        accent: "#38bdf8",
        index: 0,
      },
    ];
    for (const sectionMeta of SECTIONS) {
      const firstIndex = slides.findIndex(
        (s) => s.sectionId === sectionMeta.id,
      );
      if (firstIndex >= 0) {
        items.push({
          id: sectionMeta.id,
          titre: sectionMeta.titre,
          description: sectionMeta.description,
          accent: sectionMeta.accent,
          index: firstIndex,
        });
      }
    }
    return items;
  }, [slides]);

  function handleSelectSommaire(targetIndex) {
    setSommaireOpen(false);
    goTo(targetIndex);
  }

  const SlideComponent = slide?.Component;

  return (
    <div className="presentation" ref={slideRootRef}>
      <p className="sr-only" aria-live="polite">
        Diapositive {index + 1} sur {total} : {slide?.title}
      </p>

      <header className="barre-haute">
        <div className="marque">
          <span className="marque-titre">DevOps — Présentation interactive</span>
          {section && (
            <span className="marque-section">{section.titre}</span>
          )}
        </div>
        <div className="actions">
          <span className="compteur" aria-label={`Diapositive ${index + 1} sur ${total}`}>
            {index + 1} / {total}
          </span>
          <button
            type="button"
            className="bouton"
            onClick={() => setSommaireOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={sommaireOpen}
          >
            <List size={16} aria-hidden="true" />
            Sommaire
          </button>
        </div>
      </header>

      <main className="zone-diapositive zone-defilante" ref={slideZoneRef}>
        <div className="diapositive" key={slide?.id}>
          {SlideComponent ? (
            <SlideComponent />
          ) : (
            <PlaceholderSlide section={section ?? {}} />
          )}
        </div>
      </main>

      <Controls
        onPrevious={previous}
        onNext={next}
        isFirst={isFirst}
        isLast={isLast}
        progressPercent={progressPercent}
      />

      <Sommaire
        open={sommaireOpen}
        items={sommaireItems}
        currentIndex={index}
        onSelect={handleSelectSommaire}
        onClose={() => setSommaireOpen(false)}
      />
    </div>
  );
}
