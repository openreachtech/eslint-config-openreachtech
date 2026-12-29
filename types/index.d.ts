import {
  Linter,
} from 'eslint'

import './eslint-type.d.ts'

export const coreConfig: Linter.FlatConfig

export const eslintCommentsPluginConfig: Linter.FlatConfig
export const jestPluginConfig: Linter.FlatConfig
export const jsdocPluginConfig: Linter.FlatConfig
export const openreachtechPluginConfig: Linter.FlatConfig
export const stylisticPluginConfig: Linter.FlatConfig

export const codingOrtCustomPluginConfig: Linter.FlatConfig
export const jestOrtCustomPluginConfig: Linter.FlatConfig

export const coreRuleOptionHash: {
  'id-denylist': {
    spreadOptions: Array<string>
  }
  'id-length': {
    exceptions: Array<string>
  }
  'new-cap': {
    capIsNewExceptions: Array<string>
  }
  'no-restricted-properties': {
    spreadOptions: Array<{
      object?: string
      property?: string
      message: string
    }>
  }
  'no-restricted-syntax': {
    spreadOptions: Array<{
      selector: string
      message: string
    }>
  }
  'no-shadow': {
    allow: Array<string>
  }
}

export { default as BaseListener } from '../lib/custom/listeners/BaseListener.js'
export { default as ESLintPluginBuilder } from '../lib/custom/ESLintPluginBuilder.js'
export { default as ESLintRuleBuilder } from '../lib/custom/ESLintRuleBuilder.js'
export { default as SelectorListener } from '../lib/custom/listeners/SelectorListener.js'
export { default as SelectorListenerCtorsBuilder } from '../lib/custom/SelectorListenerCtorsBuilder.js'

declare const configurations: Array<Linter.FlatConfig>

export default configurations
