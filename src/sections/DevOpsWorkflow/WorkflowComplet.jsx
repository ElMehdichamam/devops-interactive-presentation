import { useEffect, useState } from "react";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code,
  Database,
  FlaskConical,
  Gauge,
  GitBranch,
  Hammer,
  Pause,
  Play,
  RefreshCw,
  Rocket,
  RotateCcw,
} from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";
import "./workflow.css";

const ETAPES = [
  {
    icone: Code,
    libelle: "Code",
    titre: "1. Le développeur écrit le code",
    texte:
      "Tout commence sur la machine d'un développeur : une fonctionnalité, une correction. Le code est écrit, testé localement, et préparé à être partagé avec l'équipe — la boucle s'ouvre ici, et c'est ici qu'elle se refermera à l'étape 10.",
    trace: `# Sur le poste du développeur
$ git add .
$ git commit -m "feat: endpoints de commande avec pagination"`,
  },
  {
    icone: GitBranch,
    libelle: "Push Git",
    titre: "2. Le code est poussé sur Git",
    texte:
      "Le commit est envoyé sur le dépôt distant (GitLab, GitHub) : il devient la source de vérité partagée, datée et attribuée. Pour la plateforme CI/CD, ce push est un événement — le déclencheur immédiat de l'étape suivante.",
    trace: `$ git push origin main
→ dépôt mis à jour : commit a1b2c3d sur main
→ notification envoyée au système CI/CD`,
  },
  {
    icone: Rocket,
    libelle: "Pipeline CI",
    titre: "3. GitLab CI déclenche un pipeline",
    texte:
      "La plateforme réceptionne l'événement et crée un pipeline pour ce commit exact : les étapes déclarées dans .gitlab-ci.yml (build, test, deploy — section 7) démarrent sur des runners, dans des environnements propres. Aucun humain ne lance rien : le push suffit.",
    trace: `# Pipeline #42 créé pour le commit a1b2c3d
stages: build → test → deploy
variables injectées: CI_COMMIT_SHA=a1b2c3d…`,
  },
  {
    icone: FlaskConical,
    libelle: "Tests auto",
    titre: "4. Les tests automatiques valident le code",
    texte:
      "Les jobs de test tournent : installation reproductible, tests unitaires et d'intégration. Si un seul échoue, le pipeline s'arrête et le développeur reçoit le verdict en quelques minutes, avec les logs — avant que le moindre utilisateur ne soit exposé. Si tout est vert, on passe à l'emballage.",
    trace: `# Job test (runner, conteneur node:20-alpine)
$ npm ci && npm test
✔ 214 tests passent   (2 min 14 s)
→ pipeline autorisé à continuer`,
  },
  {
    icone: Hammer,
    libelle: "Image Docker",
    titre: "5. L'image Docker est construite",
    texte:
      "Le job build exécute docker build depuis le Dockerfile de la section 3 : couches en cache réutilisées, dépendances installées une seule fois. Le résultat est un artefact unique et immuable — l'image étiquetée par la version, qui servira partout, de la préproduction à la production.",
    trace: `# Job build
$ docker build -t registry.exemple.fr/api:a1b2c3d .
✔ image construite en 38 s (cache des dépendances réutilisé)`,
  },
  {
    icone: Database,
    libelle: "Registre",
    titre: "6. L'image est poussée dans le registre",
    texte:
      "L'image est déposée dans le registre privé du fournisseur cloud (ECR, ACR, Artifact Registry) avec son authentification propre. Le registre devient le magasin des versions déployables : chaque numéro de version correspond à un commit testé, et revenir en arrière redeviendra un simple changement d'étiquette.",
    trace: `# Job packaging
$ docker push registry.exemple.fr/api:a1b2c3d
a1b2c3d: digest sha256:9f8e… — poussé avec succès`,
  },
  {
    icone: Cloud,
    libelle: "Déploiement cloud",
    titre: "7. L'application est déployée dans le cloud",
    texte:
      "Le pipeline déploie l'image suivante sur la plateforme cible (ECS Fargate, Container Apps, Cloud Run ou Kubernetes managé), avec des identifiants temporaires à privilèges minimaux. La plateforme lance les nouveaux conteneurs, bascule le trafic progressivement et remplace les anciens — les utilisateurs ne voient rien, ou presque.",
    trace: `# Job deploy (identifiants temporaires OIDC)
$ terraform apply   # infrastructure inchangée, image mise à jour
✔ service api mis à jour — 2 instances sur la nouvelle version
✔ vérifications de santé (smoke tests) : vertes`,
  },
  {
    icone: Activity,
    libelle: "Prometheus",
    titre: "8. Prometheus collecte les métriques de production",
    texte:
      "Dès la mise en service, Prometheus scrape les endpoints /metrics des conteneurs toutes les 15 secondes (section 8) : requêtes, erreurs, latences, CPU, mémoire. Les nouvelles métriques de cette version alimentent sa base temporelle — la production devient observable en continu.",
    trace: `# Toutes les 15 s, Prometheus interroge chaque cible
GET http://api:3000/metrics
→ http_requests_total{code="200"} 128431  (en croissance)`,
  },
  {
    icone: Gauge,
    libelle: "Grafana",
    titre: "9. Grafana visualise, les alertes surveillent",
    texte:
      "Le tableau de bord Grafana interroge Prometheus en PromQL et dessine l'état réel : le taux d'erreurs reste-t-il sous les 1 % ? La latence p95 est-elle stable après ce déploiement ? Si une règle d'alerte franchit son seuil durablement, Alertmanager prévient l'équipe — idéalement avant les utilisateurs.",
    trace: `# Panneau « Taux d'erreurs 5xx » (Grafana → Prometheus)
sum(rate(http_requests_total{code=~"5.."}[5m]))
  / sum(rate(http_requests_total[5m]))
→ 0,4 % : sain, aucune alerte`,
  },
  {
    icone: RefreshCw,
    libelle: "Feedback",
    titre: "10. Le feedback nourrit le prochain cycle",
    texte:
      "Les métriques, les logs et les retours utilisateurs deviennent des sujets de travail : une latence qui grimpe ouvre un ticket, une erreur récurrente devient un test de régression, une amélioration validée en production guide la suite. Le développeur écrit le code suivant — et la boucle recommence, du commit au cloud.",
    trace: `# Boucle refermée : le feedback devient du travail
→ ticket « p95 > 500 ms sur /commandes, traces à l'appui »
→ nouveau commit → nouveau pipeline → …`,
  },
];

const DELAI_LECTURE_MS = 3000;

/**
 * Lecteur du workflow DevOps complet : rejouable et contrôlable
 * étape par étape (boutons précédent/suivant, lecture/pause,
 * recommencer, ou clic direct sur une étape). La lecture
 * automatique ne démarre jamais toute seule.
 */
export function WorkflowComplet() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const etape = ETAPES[index];
  const IconeEtape = etape.icone;

  // Lecture automatique : avance toutes les 3 s, s'arrête à la fin.
  // Désactivée si l'utilisateur préfère un mouvement réduit.
  useEffect(() => {
    if (!isPlaying || reducedMotion) return undefined;
    const minuteur = window.setInterval(() => {
      setIndex((current) => {
        if (current >= ETAPES.length - 1) {
          setIsPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, DELAI_LECTURE_MS);
    return () => window.clearInterval(minuteur);
  }, [isPlaying, reducedMotion]);

  function goToStep(target) {
    setIsPlaying(false);
    setIndex(Math.min(Math.max(target, 0), ETAPES.length - 1));
  }

  function handlePlayPause() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (index >= ETAPES.length - 1) setIndex(0);
    setIsPlaying(true);
  }

  function handleRestart() {
    setIsPlaying(false);
    setIndex(0);
  }

  const progression = (index / (ETAPES.length - 1)) * 100;

  return (
    <SlideLayout
      sectionLabel="Le workflow DevOps complet"
      title="Du poste du développeur à Grafana : la chaîne complète, rejouable"
      intro="Les dix étapes de toute la présentation, enchaînées une fois pour toutes. Contrôlez la lecture comme vous le souhaitez — bouton lecture, étapes cliquables, retour au départ — pour la rejouer autant de fois que nécessaire devant la classe."
    >
      <div className="wf-joueur" data-animate>
        <div className="wf-piste">
          <div className="wf-ligne-fond" aria-hidden="true" />
          <div
            className="wf-ligne-remplie"
            aria-hidden="true"
            style={{ width: `${progression * 0.9}%` }}
          />
          <ol className="wf-noeuds" aria-label="Les dix étapes du workflow DevOps">
            {ETAPES.map((item, i) => {
              const Icone = item.icone;
              const classe =
                i === index
                  ? "wf-noeud-bouton actif"
                  : i < index
                    ? "wf-noeud-bouton termine"
                    : "wf-noeud-bouton";
              return (
                <li key={item.libelle} style={{ display: "contents" }}>
                  <button
                    type="button"
                    className={classe}
                    aria-pressed={i === index}
                    aria-label={`Étape ${i + 1} : ${item.libelle}`}
                    onClick={() => goToStep(i)}
                  >
                    <span className="wf-noeud-cercle">
                      <Icone aria-hidden="true" />
                    </span>
                    <span className="wf-noeud-libelle">{item.libelle}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="wf-controles">
          <button
            type="button"
            className="bouton bouton-primaire"
            onClick={handlePlayPause}
            aria-label={isPlaying ? "Mettre la lecture en pause" : "Lire le workflow automatiquement"}
          >
            {isPlaying ? (
              <>
                <Pause aria-hidden="true" /> Pause
              </>
            ) : (
              <>
                <Play aria-hidden="true" /> Lecture
              </>
            )}
          </button>
          <button
            type="button"
            className="bouton"
            disabled={index === 0}
            onClick={() => goToStep(index - 1)}
          >
            <ChevronLeft aria-hidden="true" /> Étape précédente
          </button>
          <button
            type="button"
            className="bouton"
            disabled={index === ETAPES.length - 1}
            onClick={() => goToStep(index + 1)}
          >
            Étape suivante <ChevronRight aria-hidden="true" />
          </button>
          <button type="button" className="bouton" onClick={handleRestart}>
            <RotateCcw aria-hidden="true" /> Recommencer
          </button>
          <span className="wf-compteur" aria-live="polite">
            Étape {index + 1} sur {ETAPES.length}
          </span>
        </div>

        <div
          className="wf-progression"
          role="progressbar"
          aria-label="Progression dans le workflow"
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={ETAPES.length}
        >
          <div className="wf-progression-remplie" style={{ width: `${progression}%` }} />
        </div>

        <article className="wf-detail" key={index}>
          <h3 className="wf-detail-titre">
            <IconeEtape
              size={24}
              aria-hidden="true"
              style={{ verticalAlign: "-5px", marginRight: "0.5rem", color: "var(--accent)" }}
            />
            {etape.titre}
          </h3>
          <p className="wf-detail-texte">{etape.texte}</p>
          <CodeBlock title="Trace concrète de l'étape" code={etape.trace} />
        </article>
      </div>
    </SlideLayout>
  );
}
