// Configuration Babel utilisée par Jest (tests). Le build de production
// continue d'être assuré par Vite — ce fichier ne le concerne pas.
module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],
};
