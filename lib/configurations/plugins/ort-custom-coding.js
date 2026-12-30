import ESLintPluginBuilder from '../../custom/ESLintPluginBuilder.js'

import ruleManifestLookup from '../../custom/rules/coding/rule-manifest-lookup.js'

export default ESLintPluginBuilder.create({
  pluginScope: '@ort',
  category: 'coding',
  ruleManifestLookup,
})
  .buildConfig()
