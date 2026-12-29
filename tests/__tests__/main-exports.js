import {
  default as exportedDefault,
  coreConfig,

  eslintCommentsPluginConfig,
  jestPluginConfig,
  jsdocPluginConfig,
  openreachtechPluginConfig,
  stylisticPluginConfig,

  codingOrtCustomPluginConfig,
  jestOrtCustomPluginConfig,

  coreRuleOptionHash,
} from '../../index.js'

import * as mainExports from '../../index.js'

import configAll from '../../lib/eslint.config.js'

import expectedCoreConfig from '../../lib/configurations/core.js'

import expectedEslintCommentsConfig from '../../lib/configurations/plugins/eslint-comments.js'
import expectedJestConfig from '../../lib/configurations/plugins/jest.js'
import expectedJsdocConfig from '../../lib/configurations/plugins/jsdoc.js'
import expectedOpenreachtechConfig from '../../lib/configurations/plugins/openreachtech.js'
import expectedStylisticConfig from '../../lib/configurations/plugins/stylistic.js'

import expectedCodingOrtCustomConfig from '../../lib/configurations/plugins/ort-custom-coding.js'
import expectedJestOrtCustomConfig from '../../lib/configurations/plugins/ort-custom-jest.js'

import expectedCoreRuleOptionHash from '../../lib/configurations/core-rule-option-hash.js'

import { default as BaseListenerActual } from '../../lib/custom/listeners/BaseListener.js'
import { default as ESLintPluginBuilderActual } from '../../lib/custom/ESLintPluginBuilder.js'
import { default as ESLintRuleBuilderActual } from '../../lib/custom/ESLintRuleBuilder.js'
import { default as SelectorListenerActual } from '../../lib/custom/listeners/SelectorListener.js'
import { default as SelectorListenerCtorsBuilderActual } from '../../lib/custom/SelectorListenerCtorsBuilder.js'

describe('main exports', () => {
  describe('export default', () => {
    test('should export the Open Reach Tech ESLint config', () => {
      expect(exportedDefault)
        .toBe(configAll)
    })
  })

  describe('export coreConfig', () => {
    test('should export core config of the Open Reach Tech ESLint config', () => {
      expect(coreConfig)
        .toBe(expectedCoreConfig)
    })
  })

  describe('export eslintCommentsPluginConfig', () => {
    test('should export the ESLint Comments plugin config', () => {
      expect(eslintCommentsPluginConfig)
        .toBe(expectedEslintCommentsConfig)
    })
  })

  describe('export jestPluginConfig', () => {
    test('should export the Jest plugin config', () => {
      expect(jestPluginConfig)
        .toBe(expectedJestConfig)
    })
  })

  describe('export jsdocPluginConfig', () => {
    test('should export the JSDoc plugin config', () => {
      expect(jsdocPluginConfig)
        .toBe(expectedJsdocConfig)
    })
  })

  describe('export openreachtechPluginConfig', () => {
    test('should export the Open Reach Tech plugin config', () => {
      expect(openreachtechPluginConfig)
        .toBe(expectedOpenreachtechConfig)
    })
  })

  describe('export stylisticPluginConfig', () => {
    test('should export the stylistic plugin config', () => {
      expect(stylisticPluginConfig)
        .toBe(expectedStylisticConfig)
    })
  })

  describe('export codingOrtCustomPluginConfig', () => {
    test('should export the coding plugin config of the ORT custom rules', () => {
      expect(codingOrtCustomPluginConfig)
        .toBe(expectedCodingOrtCustomConfig)
    })
  })

  describe('export jestOrtCustomPluginConfig', () => {
    test('should export the jest plugin config of the ORT custom rules', () => {
      expect(jestOrtCustomPluginConfig)
        .toBe(expectedJestOrtCustomConfig)
    })
  })

  describe('export coreRuleOptionHash', () => {
    test('should export the core rule option hash', () => {
      expect(expectedCoreRuleOptionHash)
        .toBe(coreRuleOptionHash)
    })
  })
})

describe('main exports', () => {
  describe('export modules of custom rules', () => {
    /**
     * @type {Array<{
     *   input: keyof typeof mainExports
     *   expected: (typeof mainExports)[keyof typeof mainExports]
     * }>}
     */
    const cases = [
      { input: 'BaseListener', expected: BaseListenerActual },
      { input: 'ESLintPluginBuilder', expected: ESLintPluginBuilderActual },
      { input: 'ESLintRuleBuilder', expected: ESLintRuleBuilderActual },
      { input: 'SelectorListener', expected: SelectorListenerActual },
      { input: 'SelectorListenerCtorsBuilder', expected: SelectorListenerCtorsBuilderActual },
    ]

    test.each(cases)('as $input', ({ input, expected }) => {
      const received = mainExports[input]

      expect(received)
        .toBe(expected) // same reference
    })
  })
})

/*
 * NOTE: The count is what catches an export added to index.js and
 * never listed in this file. Without it a new export ships uncovered,
 * and the cases that remain all still pass.
 */
describe('main exports', () => {
  describe('should hold no export this file does not list', () => {
    test('when every export is counted', () => {
      const received = Object.keys(mainExports)

      expect(received)
        .toHaveLength(15)
    })
  })
})
