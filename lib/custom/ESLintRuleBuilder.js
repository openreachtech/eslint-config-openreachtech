/**
 * Builder of the structure of one ESLint rule.
 *
 * It builds `meta` and `create()` of the rule from the manifest of the rule:
 * its `meta` and the listeners that handle the selectors.
 */
export default class ESLintRuleBuilder {
  /**
   * Constructor.
   *
   * @param {ESLintType.RuleManifest} params - Parameters of constructor.
   */
  constructor ({
    meta,
    ListenerCtors,
  }) {
    this.meta = meta
    this.ListenerCtors = ListenerCtors
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof ESLintRuleBuilder ? X : never} T, X
   * @param {ESLintType.RuleManifest} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    meta,
    ListenerCtors,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        meta,
        ListenerCtors,
      })
    )
  }

  /**
   * Build the structure of the rule.
   *
   * @returns {ESLintType.RuleModule} Rule that ESLint registers in a plugin.
   * @public
   */
  buildRule () {
    return {
      meta: this.meta,
      create: this.defineCreateRuleBuilder(),
    }
  }

  /**
   * Define the function that builds the listener lookup of a context.
   *
   * ESLint calls it as `create()` of the rule, once for each file.
   *
   * @returns {(context: ESLintType.RuleContext) => Record<string, ESLintType.Handler>} Builder of the listener lookup.
   */
  defineCreateRuleBuilder () {
    return context => this.buildListenerLookup({
      context,
    })
  }

  /**
   * Build the lookup of listeners by selector, which is what `create()` of the rule returns.
   *
   * @param {{
   *   context: ESLintType.RuleContext
   * }} params - Parameters.
   * @returns {Record<string, ESLintType.Handler>} Handlers by selector.
   */
  buildListenerLookup ({
    context,
  }) {
    return Object.fromEntries(
      this.ListenerCtors
        .map(Ctor =>
          Ctor.create({
            meta: this.meta,
            context,
          })
        )
        .map(it => it.buildListenerEntry())
    )
  }
}
