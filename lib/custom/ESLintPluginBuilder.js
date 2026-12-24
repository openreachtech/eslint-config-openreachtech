import ESLintRuleBuilder from './ESLintRuleBuilder.js'

/**
 * Builder of the plugins and the rules of all custom rules.
 *
 * It splits each key of the lookup of rule manifests, `<category>/<rule-name>`, at its first `/`,
 * and builds one plugin per category together with the severity of every rule.
 * Each rule is built by `ESLintRuleBuilder`.
 */
export default class ESLintPluginBuilder {
  /**
   * Constructor.
   *
   * @param {{
   *   pluginScope: string
   *   ruleManifestLookup: Record<string, ESLintType.RuleManifest>
   * }} params - Parameters of constructor.
   */
  constructor ({
    pluginScope,
    ruleManifestLookup,
  }) {
    this.pluginScope = pluginScope
    this.ruleManifestLookup = ruleManifestLookup
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof ESLintPluginBuilder ? X : never} T, X
   * @param {{
   *   pluginScope: string
   *   ruleManifestLookup: Record<string, ESLintType.RuleManifest>
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    pluginScope,
    ruleManifestLookup,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        pluginScope,
        ruleManifestLookup,
      })
    )
  }

  /**
   * get: Constructor of the builder of a rule.
   *
   * @returns {typeof ESLintRuleBuilder} Constructor of the builder of a rule.
   */
  static get RuleBuilderCtor () {
    return ESLintRuleBuilder
  }

  /**
   * Create the builder of a rule.
   *
   * @param {{
   *   manifest: ESLintType.RuleManifest
   * }} params - Parameters.
   * @returns {ESLintRuleBuilder} Builder of the rule.
   */
  static createRuleBuilder ({
    manifest,
  }) {
    return this.RuleBuilderCtor.create(manifest)
  }

  /**
   * get: Constructor of this class.
   *
   * @returns {typeof ESLintPluginBuilder} Constructor of this class.
   */
  get Ctor () {
    return /** @type {typeof ESLintPluginBuilder} */ (this.constructor)
  }

  /**
   * Build the config that registers the plugins and the rules.
   *
   * @returns {{
   *   plugins: Record<string, ESLintType.Plugin>
   *   rules: Record<string, [ESLintType.Severity]>
   * }} Config of the plugins and the rules.
   * @public
   */
  buildConfig () {
    return {
      plugins: this.buildPluginLookup(),
      rules: this.buildRuleSeverityLookup(),
    }
  }

  /**
   * Build the lookup of plugins by `<pluginScope>/<category>`.
   *
   * @returns {Record<string, ESLintType.Plugin>} Plugins by key.
   */
  buildPluginLookup () {
    return Object.fromEntries(
      this.extractCategories()
        .map(it => [
          `${this.pluginScope}/${it}`,
          this.buildPlugin({
            category: it,
          }),
        ])
    )
  }

  /**
   * Extract the categories in the order of their first appearance.
   *
   * @returns {Array<string>} Categories, each of which appears once.
   */
  extractCategories () {
    const categories = Object.keys(this.ruleManifestLookup)
      .map(it =>
        it.replace(/\/.*$/u, '')
      )

    return [...new Set(categories)]
  }

  /**
   * Build the plugin of a category.
   *
   * @param {{
   *   category: string
   * }} params - Parameters.
   * @returns {ESLintType.Plugin} Plugin that keeps the rules of the category by rule name.
   */
  buildPlugin ({
    category,
  }) {
    return {
      rules: Object.fromEntries(
        Object.entries(this.ruleManifestLookup)
          .filter(([key]) =>
            key.startsWith(`${category}/`)
          )
          .map(([key, manifest]) => [
            key.replace(/^[^/]*\//u, ''),
            this.Ctor.createRuleBuilder({
              manifest,
            })
              .buildRule(),
          ])
      ),
    }
  }

  /**
   * Build the lookup of the severities of the rules by `<pluginScope>/<category>/<rule-name>`.
   *
   * Each severity is held in an array, as ESLint takes it with the options of the rule.
   * It is `error` unless the manifest of the rule gives another.
   *
   * @returns {Record<string, [ESLintType.Severity]>} Severities of the rules by rule ID.
   */
  buildRuleSeverityLookup () {
    return Object.fromEntries(
      Object.entries(this.ruleManifestLookup)
        .map(([key, { severity = 'error' }]) => [
          `${this.pluginScope}/${key}`,
          [severity],
        ])
    )
  }
}
