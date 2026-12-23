import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Ignore generated and dependency folders
  globalIgnores(['dist/**', 'coverage/**', 'node_modules/**']),

  {
    // Apply these settings to JavaScript and JSX files
    files: ['**/*.{js,jsx}'],

    // Extend recommended ESLint and React plugin rules
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    languageOptions: {
      // Define browser globals and enable JSX parsing
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])