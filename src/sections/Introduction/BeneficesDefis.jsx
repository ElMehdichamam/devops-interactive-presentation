import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./introduction.css";

export function BeneficesDefis() {
  return (
    <SlideLayout
      sectionLabel="Introduction au DevOps"
      title="Bénéfices, défis et culture DevOps"
      intro="Le DevOps apporte des gains mesurables, mais ce n'est pas un interrupteur que l'on allume : c'est un changement profond des habitudes de travail."
    >
      <div className="intro-colonnes">
        <section className="intro-panneau" data-animate aria-label="Bénéfices du DevOps">
          <h3 className="intro-panneau-titre">Les bénéfices</h3>
          <ul>
            <li>
              <strong>Livraisons plus fréquentes et plus petites.</strong>{" "}
              Chaque mise en production contient peu de changements : en cas de
              problème, on sait exactement où regarder.
            </li>
            <li>
              <strong>Erreurs détectées tôt.</strong> Les tests automatiques
              trouvent les régressions en quelques minutes, pas en production
              des semaines plus tard — là où elles coûtent le plus cher.
            </li>
            <li>
              <strong>Environnements reproductibles.</strong> Le fameux « ça
              marche sur ma machine » disparaît : l'infrastructure est du code,
              l'application un conteneur identique partout.
            </li>
            <li>
              <strong>Rétablissement plus rapide.</strong> Déploiements
              réversibles, surveillance continue et automatisation réduisent le
              temps entre un incident et le retour du service.
            </li>
            <li>
              <strong>Feedback utilisateur quasi immédiat.</strong> Les décisions
              produit s'appuient sur des mesures réelles, pas sur des intuitions.
            </li>
          </ul>
        </section>

        <section className="intro-panneau" data-animate aria-label="Défis du DevOps">
          <h3 className="intro-panneau-titre">Les défis</h3>
          <ul>
            <li>
              <strong>La culture avant les outils.</strong> Acheter Jenkins ou
              Kubernetes ne change rien si les équipes continuent de se renvoyer
              les incidents. Les résistances au changement sont le premier obstacle.
            </li>
            <li>
              <strong>La montée en compétences.</strong> Linux, réseaux,
              scriptage, cloud, conteneurs : le profil DevOps est large et les
              formations prennent du temps.
            </li>
            <li>
              <strong>La sécurité à ne pas oublier.</strong> Automatiser vite ne
              doit pas dire déployer sans contrôle : la sécurité doit être
              intégrée au pipeline dès la conception (on parle de DevSecOps).
            </li>
            <li>
              <strong>La complexité des outils.</strong> Trop d'outils mal
              choisis produisent des pipelines fragiles, incompris et impossibles
              à maintenir.
            </li>
            <li>
              <strong>La responsabilité partagée.</strong> « Vous construisez,
              vous l'exploitez » : accepter d'être réveillé la nuit par son
              propre code est un vrai changement de métier.
            </li>
          </ul>
        </section>
      </div>

      <Callout variant="succes" titre="La culture, au cœur du DevOps">
        <p>
          Le DevOps repose sur la <strong>collaboration</strong> (des objectifs
          communs plutôt que des indicateurs opposés), la{" "}
          <strong>responsabilité partagée</strong> jusqu'en production et
          l'<strong>amélioration continue</strong> : après chaque incident, une
          analyse <em>sans recherche de coupable</em> (« blameless postmortem »)
          transforme l'échec en apprentissage collectif.
        </p>
      </Callout>
    </SlideLayout>
  );
}
