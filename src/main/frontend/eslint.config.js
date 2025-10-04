// ESLint flat config for React + TypeScript (ESLint v9)
import js from '@eslint/js'
import globals from 'globals'
import tsParser from '@typescript-eslint/parser'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import reactPlugin from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import prettier from 'eslint-config-prettier'

export default [
  // Ignore build artifacts and generated code
  {
    ignores: ['dist/**', 'build/**', 'node_modules/**', 'coverage/**', 'src/lib/api/**']
  },
  // Base JS recommended rules
  js.configs.recommended,
  // React recommended rules
  reactPlugin.configs.flat.recommended,
  // Project-specific settings and hooks plugin
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true }
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
        React: 'readonly'
      }
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      'react-hooks': reactHooks
    },
    rules: {
      // Include TypeScript recommended rules
      ...tsPlugin.configs.recommended.rules,
      // Include the official React Hooks rules
      ...reactHooks.configs.recommended.rules,
      // We use TypeScript, so no need for prop-types
      'react/prop-types': 'off',
      // React 17+ with new JSX transform, React in scope not required
      'react/react-in-jsx-scope': 'off',
      // Project-wide relaxations to align with current codebase state
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      'no-useless-catch': 'off',
      'no-useless-escape': 'off'
    },
    settings: {
      react: { version: 'detect' }
    }
  },
  // Prettier should be the last to disable formatting conflicts
  prettier
]
