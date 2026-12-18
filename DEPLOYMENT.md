# Déploiement Docker de la présentation

L’application Vite est packagée dans une image **multi-étapes** : une étape Node construit le dossier `dist/` (`npm run build`), puis une étape Nginx Alpine sert uniquement ce `dist/` généré — ni `node_modules`, ni le code source n’entrent dans l’image finale.

Fichiers concernés :

- `Dockerfile` — build Node 24 (dépendances d’abord pour le cache, `npm ci` depuis le lockfile) puis runtime Nginx 1.27 Alpine ;
- `nginx.conf` — routage SPA (`try_files … /index.html`), cache long sur les assets hashés de Vite, `no-cache` sur `index.html`, endpoint `/health` ;
- `.dockerignore` — contexte de build réduit (artefacts, secrets, code tiers vendu).

## Construire l’image

Depuis la racine du dépôt :

```bash
docker build -t devops-presentation:latest .
```

## Lancer le conteneur

```bash
docker run --rm -d --name devops-presentation -p 8080:80 devops-presentation:latest
```

- `--rm -d` : conteneur détaché, supprimé à son arrêt ;
- `-p 8080:80` : le port 80 du conteneur (Nginx) est publié sur le port 8080 de la machine hôte — ouvrez ensuite <http://localhost:8080>.

## Vérifier que tout fonctionne

```bash
docker ps                                   # le conteneur est « Up », port 8080 publié
curl -I http://localhost:8080/              # 200 OK, text/html
curl http://localhost:8080/health           # → ok
curl -s http://localhost:8080/une/route    # → le HTML de la SPA (repli index.html)
docker logs devops-presentation             # logs Nginx, en cas de problème
```

## Arrêter

```bash
docker stop devops-presentation             # --rm supprime le conteneur à l’arrêt
```

Pour reconstruire après une modification du code, relancez simplement `docker build -t devops-presentation:latest .` (le cache réutilise les couches inchangées, notamment l’installation des dépendances tant que `package-lock.json` n’a pas bougé).

## Validation de l’image via GitLab CI

Le stage `docker` de `.gitlab-ci.yml` (après `lint`, `test` et `build`, réservé à la branche `main`) construit l’image depuis ce `Dockerfile` dans le daemon éphémère du runner et en vérifie l’existence (`docker image inspect`). Portée de cette phase : **aucun push vers un registre, aucun déploiement distant** (ni Vercel, ni serveur) — l’image construite en CI valide le Dockerfile de bout en bout, de la même façon que le `docker build` local documenté ci-dessus. La publication dans un registre et le déploiement feront l’objet d’une phase ultérieure.

Pour activer et lancer la pipeline sur GitLab :

1. **Pousser le code** — le fichier `.gitlab-ci.yml` doit être commité et poussé à la racine du dépôt GitLab (branche `main` pour les jobs de production `build`/`docker` ; `lint` et `test` tournent aussi sur les autres branches et demandes de fusion).
2. **Vérifier le runner** — le job `docker` utilise le service `docker:27-dind`, qui exige un runner en mode privilégié : runners partagés GitLab.com (vérifier dans Build → Runners que les runners partagés sont activés pour le projet), ou runner auto-hébergé déclaré avec `privileged = true`. Alternative sans mode privilégié : basculer le job sur Kaniko. Les stages Node (`lint`/`test`/`build`) n’ont besoin d’aucun privilège.
3. **Lancer et suivre** — Build → Pipelines → « Run pipeline » (branche `main`), ou automatiquement à chaque push : les quatre stages s’enchaînent (`lint` → `test` → `build` → `docker`), un stage ne démarre que si le précédent a réussi ; cliquez chaque job pour ses logs, et récupérez les artefacts `dist/` (job build) et `coverage/` (job test) depuis leur page. Aucune variable CI n’est à déclarer pour cette phase : le cache npm est entièrement décrit dans le fichier (clé = `package-lock.json`, chemin `.npm`).
