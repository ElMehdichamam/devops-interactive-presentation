import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cicd.css";

const BENEFICES = [
  {
    titre: "Feedback en minutes, pas en semaines",
    texte:
      "Un test cassé à 9 h est connu à 9 h 06, avec les logs — pas rapporté par un client trois semaines plus tard.",
  },
  {
    titre: "Des livraisons petites et fréquentes",
    texte:
      "Chaque livraison contient peu de changements : plus facile à tester, à comprendre en cas de problème, et à annuler.",
  },
  {
    titre: "La branche principale toujours verte",
    texte:
      "Le code cassé ne fusionne pas : tout le monde travaille sur une base saine et déployable à tout moment.",
  },
  {
    titre: "Reproductibilité totale",
    texte:
      "Même code, mêmes tests, même artefact, sur la machine du pipeline plutôt que sur le poste d'un développeur fatigué.",
  },
  {
    titre: "Traçabilité complète",
    texte:
      "Chaque déploiement est relié à un commit, un pipeline, des logs et une personne : fini le « qui a touché au serveur ? ».",
  },
];

const LIMITES = [
  {
    titre: "Des tests à écrire et à maintenir",
    texte:
      "Un pipeline ne vaut que par ses tests : ils coûtent du temps, et les tests fragiles (flaky, qui échouent au hasard) finissent par être ignorés — le pire scénario.",
  },
  {
    titre: "Vert ne veut pas dire sans bug",
    texte:
      "Les tests vérifient ce qu'on a pensé à vérifier. Un pipeline vert avec de mauvais tests donne une fausse confiance plus dangereuse que pas de pipeline.",
  },
  {
    titre: "Une infrastructure à dimensionner",
    texte:
      "Runners, stockage d'artefacts, temps de calcul : des pipelines trop longs (30 minutes) découragent et sont contournés. La vitesse du pipeline est un produit en soi.",
  },
  {
    titre: "Secrets et configurations à protéger",
    texte:
      "Variables d'accès aux environnements, credentials des registres : mal stockés, ils fuient dans les logs ou l'historique Git.",
  },
  {
    titre: "La complexité s'installe vite",
    texte:
      "Un fichier de pipeline mal structuré devient incompréhensible : il se versionne et se relit comme du code, avec la même exigence.",
  },
];

export function BeneficesLimites() {
  return (
    <SlideLayout
      sectionLabel="CI/CD : les fondamentaux"
      title="Ce que le CI/CD apporte — et ce qu'il exige"
      intro="Le CI/CD n'est pas magique : il déplace l'effort de la livraison vers l'écriture des tests et la qualité du pipeline. Les deux colonnes ci-dessous disent les gains réels et les coûts honnêtes."
    >
      <div className="intro-colonnes">
        <section className="intro-panneau" data-animate aria-label="Bénéfices du CI/CD">
          <h3 className="intro-panneau-titre">Les bénéfices</h3>
          <ul>
            {BENEFICES.map((item) => (
              <li key={item.titre}>
                <strong>{item.titre}.</strong> {item.texte}
              </li>
            ))}
          </ul>
        </section>

        <section className="intro-panneau" data-animate aria-label="Limites du CI/CD">
          <h3 className="intro-panneau-titre">Les limites et exigences</h3>
          <ul>
            {LIMITES.map((item) => (
              <li key={item.titre}>
                <strong>{item.titre}.</strong> {item.texte}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Callout variant="succes" titre="Les quatre règles d'or d'un CI/CD qui tient">
        <p>
          1. La branche principale est <strong>toujours déployable</strong> —
          jamais de code rouge fusionné. 2. Des tests <strong>rapides d'abord</strong>{" "}
          (unitaires à chaque push, intégration ensuite, jamais l'inverse) : le feedback
          doit arriver en quelques minutes. 3. Un échec est{" "}
          <strong>visible et bloquant</strong> — jamais contourné en silence.
          4. Des déploiements <strong>petits et réversibles</strong> : si annuler prend
          plus de temps que déployer, le pipeline est incomplet.
        </p>
      </Callout>
    </SlideLayout>
  );
}
