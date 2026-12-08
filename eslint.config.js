// @ts-check
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: ['dist/', 'coverage/', 'node_modules/'],
  },

  // Regras base do JavaScript
  js.configs.recommended,

  // Regras estritas do TypeScript com informação de tipos
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,

  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // Arquivos JavaScript (ex.: este arquivo) não passam por checagem de tipos
  {
    files: ['**/*.js'],
    ...tseslint.configs.disableTypeChecked,
  },

  // Deve ser o último: desativa regras de formatação que conflitam com o Prettier
  prettier,
);
