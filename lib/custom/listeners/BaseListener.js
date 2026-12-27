/**
 * Base class of listener.
 *
 * A listener encapsulates one entry of the object ESLint receives from `create()` of a rule:
 * the selector as its key and the handler as its value.
 * Each subclass declares the selector and writes the logic that reports the lint of the node.
 *
 * @abstract
 */
export default class BaseListener {
  /**
   * Constructor.
   *
   * @param {{
   *   meta: ESLintType.RuleMeta
   *   context: ESLintType.RuleContext
   * }} params - Parameters of constructor.
   */
  constructor ({
    meta,
    context,
  }) {
    this.meta = meta
    this.context = context
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof BaseListener ? X : never} T, X
   * @param {{
   *   meta: ESLintType.RuleMeta
   *   context: ESLintType.RuleContext
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    meta,
    context,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        meta,
        context,
      })
    )
  }

  /**
   * get: Selector the handler is registered for.
   *
   * @abstract
   * @returns {string} Selector of ESLint.
   * @throws {Error} If the getter is not implemented in a subclass.
   */
  static get selector () {
    throw new Error(`${this.name}.get:selector must be inherited`)
  }

  /**
   * get: Constructor of this class.
   *
   * @returns {typeof BaseListener} Constructor of this class.
   */
  get Ctor () {
    return /** @type {typeof BaseListener} */ (this.constructor)
  }

  /**
   * get: Filename of the file the context lints.
   *
   * @returns {ESLintType.RuleContext['filename']} Filename.
   */
  get filename () {
    return this.context.filename
  }

  /**
   * get: Physical filename of the file the context lints.
   *
   * @returns {ESLintType.RuleContext['physicalFilename']} Physical filename.
   */
  get physicalFilename () {
    return this.context.physicalFilename
  }

  /**
   * get: Working directory the context lints in.
   *
   * @returns {ESLintType.RuleContext['cwd']} Working directory.
   */
  get cwd () {
    return this.context.cwd
  }

  /**
   * get: Options of the rule the context belongs to.
   *
   * @returns {ESLintType.RuleContext['options']} Options.
   */
  get options () {
    return this.context.options
  }

  /**
   * get: Source code of the file the context lints.
   *
   * @returns {ESLintType.RuleContext['sourceCode']} Source code.
   */
  get sourceCode () {
    return this.context.sourceCode
  }

  /**
   * get: Shared settings of the config the context belongs to.
   *
   * @returns {ESLintType.RuleContext['settings']} Settings.
   */
  get settings () {
    return this.context.settings
  }

  /**
   * get: Language options of the config the context belongs to.
   *
   * @returns {ESLintType.RuleContext['languageOptions']} Language options.
   */
  get languageOptions () {
    return this.context.languageOptions
  }

  /**
   * Report a lint through the context.
   *
   * @param {Parameters<ESLintType.RuleContext['report']>} args - Arguments of `report()` of the context.
   * @returns {void}
   */
  invokeReport (...args) {
    this.context.report(...args)
  }

  /**
   * Build the entry of the lookup of listeners: the selector of this listener and the handler that hands a node to it.
   *
   * @returns {[string, ESLintType.Handler]} Selector and handler.
   * @public
   */
  buildListenerEntry () {
    /** @type {ESLintType.Handler} */
    const handler = node => this.reportLint({
      node,
    })

    return [
      this.Ctor.selector,
      handler,
    ]
  }

  /**
   * Report the lint of the node ESLint visits for the selector.
   *
   * NOTE: This is the entry point and the logic body of the listener. It reports through
   * `context.report()` only where the node breaks the rule, and it does not throw for a violation.
   *
   * @abstract
   * @param {{
   *   node: ESLintType.Node
   * }} params - Parameters.
   * @returns {void}
   * @throws {Error} If the method is not implemented in a subclass.
   * @public
   */
  reportLint ({
    node,
  }) {
    throw new Error(`${this.Ctor.name}#reportLint() must be inherited`)
  }
}
