/**
 * Mise en page commune à toutes les diapositives pédagogiques :
 * la section (information structurelle), le titre, une introduction courte,
 * puis le contenu libre de la diapositive.
 *
 * La priorité va à la clarté : une idée par diapositive, le texte reste
 * lisible depuis le fond d'une salle de classe.
 */
export function SlideLayout({ sectionLabel, title, intro, children }) {
  return (
    <>
      <header className="diapositive-entete" data-animate>
        {sectionLabel && <p className="diapositive-section">{sectionLabel}</p>}
        <h2 className="diapositive-titre">{title}</h2>
        {intro && <p className="diapositive-intro">{intro}</p>}
      </header>
      {children}
    </>
  );
}
