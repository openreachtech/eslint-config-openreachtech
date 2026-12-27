import ESLintPluginBuilder from '../../custom/ESLintPluginBuilder.js'

import ruleManifestLookup from '../../custom/rules/jest/rule-manifest-lookup.js'

export default ESLintPluginBuilder.create({
  pluginScope: '@ort',
  category: 'jest',
  ruleManifestLookup,
})
  .buildConfig()
