import globals from 'globals'

import coreConfiguration from './configurations/core.js'
import coreRuleOptionHash from './configurations/core-rule-option-hash.js'
import stylisticConfiguration from './configurations/plugins/stylistic.js'
import jestConfiguration from './configurations/plugins/jest.js'
import jsdocConfiguration from './configurations/plugins/jsdoc.js'
import eslintCommentsConfiguration from './configurations/plugins/eslint-comments.js'
import openreachtechConfiguration from './configurations/plugins/openreachtech.js'

import codingOrtCustomPluginConfig from './configurations/plugins/ort-custom-coding.js'
import jestOrtCustomPluginConfig from './configurations/plugins/ort-custom-jest.js'

/**
 * ESLint Config
 *
 * @type {Array<import('eslint').Linter.FlatConfig>}
 */
export default [
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,

        constructorSpy: 'readonly',
      },
      parserOptions: {
        ecmaVersion: 'latest',
      },
      sourceType: 'module',
    },
  },

  /*
   * If ignores is used without any other keys in the configuration object, then the patterns act as global ignores. Here’s an example:
   *
   * https://eslint.org/docs/latest/use/configure/configuration-files#globally-ignoring-files-with-ignores
   */
  {
    ignores: [
      '**/node_modules/**',

      '**/dist/**',
      '**/playground/**',
    ],
  },

  {
    files: [
      '**/*.cjs',
    ],
    languageOptions: {
      sourceType: 'commonjs',
    },
  },

  // Configuration of core rules
  {
    ...coreConfiguration,

    rules: {
      ...coreConfiguration.rules,
    },
  },

  // Configuration of stylistic rules
  {
    ...stylisticConfiguration,

    rules: {
      ...stylisticConfiguration.rules,
    },
  },

  // Configuration of Jest rules
  {
    ...jestConfiguration,

    rules: {
      ...jestConfiguration.rules,
    },
  },

  // Configuration of JSDoc rules
  {
    ...jsdocConfiguration,

    rules: {
      ...jsdocConfiguration.rules,
    },
  },

  // Configuration of ESLint Comments rules
  {
    ...eslintCommentsConfiguration,

    rules: {
      ...eslintCommentsConfiguration.rules,
    },
  },

  // Configuration of OpenreachTech rules
  {
    ...openreachtechConfiguration,

    rules: {
      ...openreachtechConfiguration.rules,
    },
  },

  // Configuration of ORT custom rules for coding
  codingOrtCustomPluginConfig,

  // Configuration of ORT custom rules for Jest, applied to tests only
  {
    files: [
      'tests/**/*.js',
    ],
    ...jestOrtCustomPluginConfig,
  },

  {
    files: [
      'tests/**/*.js',
    ],
    rules: {
      'max-classes-per-file': 'off',
      'no-restricted-syntax': [
        'error',
        // There are 0 or more rest parameters in the array
        // string | { selector: string, message: string }
        ...coreRuleOptionHash['no-restricted-syntax'].spreadOptions
          .filter(it => it.selector !== 'ClassDeclaration[superClass=null]:not(:has(MethodDefinition[kind=constructor])), ClassDeclaration[superClass=null]:has(MethodDefinition[kind=constructor]):not(:has(MethodDefinition[kind=constructor] AssignmentExpression[left.object.type=ThisExpression]))'), // Kick out `Do not declare static class`
      ],
      'no-undefined': 'off',

      'jsdoc/require-jsdoc': 'off',
    },
  },
]
