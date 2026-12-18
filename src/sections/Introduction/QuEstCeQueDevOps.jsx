import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./introduction.css";

export function QuEstCeQueDevOps() {
  return (
    <SlideLayout
      sectionLabel="Introduction au DevOps"
      title="Qu'est-ce que le DevOps ?"
      intro="« DevOps » est la contraction de Development (développement) et Operations (exploitation). Mais ce n'est pas un outil : c'est une façon de travailler ensemble, outillée par l'automatisation."
    >
      <div className="intro-colonnes">
        <section className="intro-panneau" data-animate aria-label="Le problème">
          <h3 className="intro-panneau-titre">Le problème de départ</h3>
          <ul>
            <li>
              <strong>Deux équipes, deux objectifs.</strong> Les développeurs
              veulent livrer vite et souvent ; l'exploitation veut de la
              stabilité. Chacun optimise son coin… et accuse l'autre quand ça
              casse.
            </li>
            <li>
              <strong>Des passages de relais coûteux.</strong> Le code passe du
              développement à la production après des semaines d'attente, et
              chaque transfert perd de l'information.
            </li>
            <li>
              <strong>« Ça marche sur ma machine ».</strong> Les environnements
              diffèrent (versions, réglages), donc des bugs n'apparaissent qu'en
              production.
            </li>
            <li>
              <strong>Des retours tardifs.</strong> On découvre les problèmes
              des mois après les décisions qui les ont causés.
            </li>
          </ul>
        </section>

        <section className="intro-panneau" data-animate aria-label="La réponse DevOps">
          <h3 className="intro-panneau-titre">La réponse DevOps</h3>
          <ul>
            <li>
              <strong>Une responsabilité partagée.</strong> La même équipe
              construit l'application et l'exploite en production : elle voit
              immédiatement les conséquences de ses choix.
            </li>
            <li>
              <strong>De l'automatisation partout.</strong> Construire, tester,
              déployer et provisionner l'infrastructure se font par des scripts
              reproductibles, pas à la main.
            </li>
            <li>
              <strong>Des livraisons petites et fréquentes.</strong> Moins de
              changement à la fois, c'est moins de risque à chaque mise en
              production — et un retour arrière plus simple.
            </li>
            <li>
              <strong>Une boucle de feedback courte.</strong> Les mesures de la
              production (logs, métriques) alimentent directement le travail
              des développeurs.
            </li>
          </ul>
        </section>
      </div>

      <Callout titre="À retenir dès le départ">
        <p>
          Le DevOps n'est ni un poste, ni un diplôme, ni un produit : c'est la
          combinaison d'une <strong>culture de collaboration</strong>, de{" "}
          <strong>pratiques d'ingénierie</strong> (intégration et déploiement
          continus) et d'<strong>outils d'automatisation</strong>. Les trois
          ensemble — jamais les outils seuls.
        </p>
      </Callout>
    </SlideLayout>
  );
}
