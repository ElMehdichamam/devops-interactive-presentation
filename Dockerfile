# Déploiement production de la présentation — build multi-étapes.
#
# Étape 1 (build) : Node installe les dépendances depuis le lockfile et
# produit le dossier dist/ (npm run build). Rien de cette étape — ni
# node_modules, ni le code source — ne passe dans l'image finale.
# Étape 2 (runtime) : Nginx Alpine sert uniquement dist/ généré.

# ---- Étape 1 : construction Vite ----
FROM node:24-alpine AS build

WORKDIR /app

# Dépendances d'abord (cache) : cette couche n'est reconstruite que lorsque
# package.json ou package-lock.json changent.
COPY package*.json ./
RUN npm ci

# Code source, puis build de production.
COPY . .
RUN npm run build

# ---- Étape 2 : service statique Nginx ----
FROM nginx:1.27-alpine

# Configuration du serveur (SPA : repli sur index.html, cache des assets).
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Seul le dist/ généré entre dans l'image finale.
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# Nginx au premier plan : le conteneur vit tant que le serveur répond.
CMD ["nginx", "-g", "daemon off;"]
