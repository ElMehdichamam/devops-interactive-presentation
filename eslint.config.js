import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // dist : artefact de build. .agents/skills : code tiers vendu avec les
  // skills de l'environnement de développement (dont le helper CommonJS du
  // skill brainstorming, qui échoue légitimement aux règles navigateur de
  // ce projet) — ce n'est pas du code applicatif et ne doit pas bloquer le
  // lint du projet. Tout le reste (src/, configs, tests) reste linté.
  globalIgnores(['dist', '.agents/skills/**']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
