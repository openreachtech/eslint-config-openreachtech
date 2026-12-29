import configAll from './lib/eslint.config.js'

export { default as coreConfig } from './lib/configurations/core.js'

export { default as eslintCommentsPluginConfig } from './lib/configurations/plugins/eslint-comments.js'
export { default as jestPluginConfig } from './lib/configurations/plugins/jest.js'
export { default as jsdocPluginConfig } from './lib/configurations/plugins/jsdoc.js'
export { default as openreachtechPluginConfig } from './lib/configurations/plugins/openreachtech.js'
export { default as stylisticPluginConfig } from './lib/configurations/plugins/stylistic.js'

export { default as codingOrtCustomPluginConfig } from './lib/configurations/plugins/ort-custom-coding.js'
export { default as jestOrtCustomPluginConfig } from './lib/configurations/plugins/ort-custom-jest.js'

export { default as coreRuleOptionHash } from './lib/configurations/core-rule-option-hash.js'

/**
 * For custom rules.
 */
export { default as BaseListener } from './lib/custom/listeners/BaseListener.js'
export { default as ESLintPluginBuilder } from './lib/custom/ESLintPluginBuilder.js'
export { default as ESLintRuleBuilder } from './lib/custom/ESLintRuleBuilder.js'
export { default as SelectorListener } from './lib/custom/listeners/SelectorListener.js'
export { default as SelectorListenerCtorsBuilder } from './lib/custom/SelectorListenerCtorsBuilder.js'

export default configAll
