import ESLintRuleBuilder from './ESLintRuleBuilder.js'

/**
 * Builder of the plugin and the rules of one category of custom rules.
 *
 * It builds the plugin of the category together with the configuration of every rule of the lookup of rule manifests,
 * whose keys are `<rule-name>`.
 * The category names the plugin and the rules, and where it is `null` the names carry no category.
 * Each rule is built by `ESLintRuleBuilder`.
 */
export default class ESLintPluginBuilder {
  /**
   * Constructor.
   *
   * @param {{
   *   pluginScope: string
   *   category: string | null
   *   ruleManifestLookup: Record<string, ESLintType.RuleManifest>
   * }} params - Parameters of constructor.
   */
  constructor ({
    pluginScope,
    category,
    ruleManifestLookup,
  }) {
    this.pluginScope = pluginScope
    this.category = category
    this.ruleManifestLookup = ruleManifestLookup
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof ESLintPluginBuilder ? X : never} T, X
   * @param {{
   *   pluginScope: string
   *   category?: string | null
   *   ruleManifestLookup: Record<string, ESLintType.RuleManifest>
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    pluginScope,
    category = null,
    ruleManifestLookup,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        pluginScope,
        category,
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
   * @param {ESLintType.RuleManifest} params - Manifest of the rule.
   * @returns {ESLintRuleBuilder} Builder of the rule.
   */
  static createRuleBuilder ({
    meta,
    ListenerCtors,
  }) {
    return this.RuleBuilderCtor.create({
      meta,
      ListenerCtors,
    })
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
   * Build the config that registers the plugin and the rules of the category.
   *
   * @returns {{
   *   plugins: Record<string, ESLintType.Plugin>
   *   rules: Record<string, [ESLintType.Severity, ...Array<unknown>]>
   * }} Config of the plugin and the rules.
   * @public
   */
  buildConfig () {
    return {
      plugins: this.buildPluginLookup(),
      rules: this.buildRuleConfigLookup(),
    }
  }

  /**
   * Build the lookup of the plugin by `#generatePluginKey()`.
   *
   * @returns {Record<string, ESLintType.Plugin>} Plugin by key.
   */
  buildPluginLookup () {
    const pluginKey = this.generatePluginKey()

    return {
      [pluginKey]: this.buildPlugin(),
    }
  }

  /**
   * Generate the key of the plugin in the plugins of the config.
   *
   * @returns {string} `<pluginScope>/<category>`, or `<pluginScope>` where the category is `null`.
   */
  generatePluginKey () {
    if (this.category === null) {
      return this.pluginScope
    }

    return `${this.pluginScope}/${this.category}`
  }

  /**
   * Build the plugin of the category.
   *
   * @returns {ESLintType.Plugin} Plugin that keeps the rules of the lookup by rule name.
   */
  buildPlugin () {
    return {
      rules: Object.fromEntries(
        Object.entries(this.ruleManifestLookup)
          .map(([
            key,
            manifest,
          ]) => [
            key,
            this.Ctor.createRuleBuilder(manifest)
              .buildRule(),
          ])
      ),
    }
  }

  /**
   * Build the lookup of the configurations of the rules by `<pluginKey>/<rule-name>`.
   *
   * Each configuration is an array of the severity followed by the options, as ESLint takes it.
   * The severity is `error` unless the manifest of the rule gives another, and the options are
   * the `defaultOptions` of the manifest.
   *
   * @returns {Record<string, [ESLintType.Severity, ...Array<unknown>]>} Configurations of the rules by rule ID.
   */
  buildRuleConfigLookup () {
    const pluginKey = this.generatePluginKey()

    return Object.fromEntries(
      Object.entries(this.ruleManifestLookup)
        .map(([
          key,
          {
            severity = 'error',
            defaultOptions = [],
          },
        ]) => [
          `${pluginKey}/${key}`,
          [
            severity,
            ...defaultOptions,
          ],
        ])
    )
  }
}
