import { ArrowRight } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cicd.css";

function Boite({ children, variante }) {
  return (
    <span className={variante ? `flux-boite ${variante}` : "flux-boite"}>
      {children}
    </span>
  );
}

function Fleche() {
  return (
    <span className="flux-fleche" aria-hidden="true">
      <ArrowRight />
    </span>
  );
}

export function PourquoiCICD() {
  return (
    <SlideLayout
      sectionLabel="CI/CD : les fondamentaux"
      title="Pourquoi automatiser la livraison ? Le coût du manuel"
      intro="Sans CI/CD, chaque livraison est un rituel manuel, lent et différent : tester à la main, copier les fichiers, configurer le serveur… et découvrir les erreurs chez les utilisateurs. Le CI/CD transforme ce rituel risqué en processus reproductible."
    >
      <section data-animate aria-label="Livraison manuelle traditionnelle">
        <h3 className="intro-panneau-titre">La livraison manuelle : lente, et elle casse</h3>
        <div className="flux-ligne">
          <Boite variante="manuelle">Code terminé</Boite>
          <Fleche />
          <Boite variante="manuelle">Tests à la main sur le poste du dev</Boite>
          <Fleche />
          <Boite variante="manuelle">Copie des fichiers sur le serveur</Boite>
          <Fleche />
          <Boite variante="manuelle">Réglages à la main, de mémoire</Boite>
          <Fleche />
          <Boite variante="manuelle">Déploiement le vendredi soir</Boite>
          <Fleche />
          <Boite variante="manuelle">Panne découverte lundi matin</Boite>
        </div>
        <p className="flux-legende">
          Chaque étape dépend d'une personne, de sa mémoire et de sa machine :
          non reproductible, non vérifiable, et l'on n'ose livrer que rarement —
          donc par gros paquets, les plus risqués.
        </p>
      </section>

      <section data-animate aria-label="Livraison automatisée avec CI/CD">
        <h3 className="intro-panneau-titre">La livraison automatisée : le pipeline fait le travail</h3>
        <div className="flux-ligne">
          <Boite>Push du code</Boite>
          <Fleche />
          <Boite>Tests automatiques</Boite>
          <Fleche />
          <Boite>Build reproductible</Boite>
          <Fleche />
          <Boite>Déploiement automatique</Boite>
          <Fleche />
          <Boite>Feedback en minutes</Boite>
        </div>
        <p className="flux-legende">
          Les mêmes vérifications, sur une machine propre, à chaque
          modification : rapide à lancer, identique pour tout le monde, et
          l'on peut livrer souvent parce que chaque livraison est petite.
        </p>
      </section>

      <Callout titre="Ce que le CI/CD achète, concrètement">
        <p>
          Des <strong>erreurs trouvées en minutes</strong> au lieu d'en
          production, des déploiements <strong>petits et fréquents</strong> au
          lieu de gros paquets trimestriels, et une livraison{" "}
          <strong>reproductible</strong> qui ne dépend plus de la mémoire d'une
          seule personne. C'est un pilier du DevOps (section 1) — les trois
          concepts qui le composent arrivent maintenant.
        </p>
      </Callout>
    </SlideLayout>
  );
}
