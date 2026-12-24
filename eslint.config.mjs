// @ts-check
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import tseslint from 'typescript-eslint'

/** Quality bar — see CLAUDE.md § "Qualité". Keep these numbers in sync with the doc. */
const LIMITS = {
  linesPerFile: 250,
  linesPerFunction: 120,
  complexity: 12,
  depth: 4,
  params: 4,
}

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['**/*.{ts,tsx,mts}'],
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
  },
  {
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      ...jsxA11y.flatConfigs.strict.rules,
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'max-lines': [
        'error',
        { max: LIMITS.linesPerFile, skipBlankLines: true, skipComments: true },
      ],
      'max-lines-per-function': [
        'error',
        { max: LIMITS.linesPerFunction, skipBlankLines: true, skipComments: true },
      ],
      complexity: ['error', LIMITS.complexity],
      'max-depth': ['error', LIMITS.depth],
      'max-params': ['error', LIMITS.params],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'always'],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'TSEnumDeclaration',
          message: 'Use a union of string literals or an `as const` object instead of enum.',
        },
      ],
      'react/jsx-no-target-blank': 'error',
      'react/no-danger': 'error',
    },
  },
  {
    // Node scripts and configs: allow console, no type-aware rules.
    files: ['scripts/**/*.mjs', '.claude/hooks/**/*.mjs', '*.config.{mjs,ts}', '*.mjs'],
    extends: [tseslint.configs.disableTypeChecked],
    rules: { 'no-console': 'off', 'max-lines-per-function': 'off', complexity: 'off' },
  },
  {
    // Tests can be longer.
    files: ['**/*.test.{ts,tsx}', 'e2e/**/*.ts'],
    rules: { 'max-lines-per-function': 'off', 'max-lines': ['error', { max: 400 }] },
  },
  prettier,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    '.lighthouseci/**',
    'next-env.d.ts',
    'docs/design/research/**',
  ]),
])
