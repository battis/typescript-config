import eslint from '@eslint/js';
import markdown from '@eslint/markdown';
import eslintConfigPrettier from 'eslint-config-prettier';
import html from 'eslint-plugin-html';
import reactHooks from 'eslint-plugin-react-hooks';
import reactYouMightNotNeedAnEffect from 'eslint-plugin-react-you-might-not-need-an-effect';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    files: ['**/*.{jsx,tsx}'],
    extends: [
      reactHooks.configs.flat.recommended,
      reactYouMightNotNeedAnEffect.configs.recommended
    ],
    rules: {
      'react-hooks/exhaustive-deps': 'error'
    }
  },
  {
    files: ['**/*.ts', '**/*.mts', '**/*.cts', '**/*.tsx', '**/*.html'],
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_'
        }
      ]
    }
  },
  {
    files: ['**/*.html'],
    plugins: { html }
  },
  {
    files: ['**/*.md'],
    plugins: {
      markdown
    },
    extends: ['markdown/recommended']
  },
  { languageOptions: { globals: globals.node } },
  { ignores: ['**/dist/*'] }
);
