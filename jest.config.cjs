// Configuration Jest — tests de la présentation (Phase 2).
// - jsdom fournit window/document sans navigateur réel.
// - Les imports CSS de l'application sont remplacés par un stub vide :
//   les tests vérifient le comportement, pas les styles.
// - GSAP et lucide-react livrent des entrées CommonJS : Jest les
//   charge directement, sans transformation supplémentaire.
module.exports = {
  testEnvironment: "jsdom",
  roots: ["<rootDir>/src"],
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  moduleNameMapper: {
    "\\.(css|scss)$": "<rootDir>/src/__mocks__/styleMock.js",
  },
};
