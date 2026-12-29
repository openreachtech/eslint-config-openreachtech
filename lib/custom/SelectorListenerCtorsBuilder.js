import SelectorListener from './listeners/SelectorListener.js'

/**
 * Builder of the listeners of a rule that only report the nodes its selectors match.
 *
 * It inflates one listener class for each entry of the lookup of the message ID to the selector.
 */
export default class SelectorListenerCtorsBuilder {
  /**
   * Constructor.
   *
   * @param {{
   *   messageSelectorLookup: Record<string, string>
   * }} params - Parameters of constructor.
   */
  constructor ({
    messageSelectorLookup,
  }) {
    this.messageSelectorLookup = messageSelectorLookup
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof SelectorListenerCtorsBuilder ? X : never} T, X
   * @param {{
   *   messageSelectorLookup: Record<string, string>
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    messageSelectorLookup,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        messageSelectorLookup,
      })
    )
  }

  /**
   * get: Constructor of the listener that is inflated for each entry.
   *
   * @returns {typeof SelectorListener} Constructor of the listener.
   */
  static get SelectorListenerCtor () {
    return SelectorListener
  }

  /**
   * Inflate the listener class that binds the selector and the message ID.
   *
   * @param {{
   *   selector: string
   *   messageId: string
   * }} params - Parameters.
   * @returns {typeof SelectorListener} Listener class that binds the selector and the message ID.
   */
  static inflateListenerCtor ({
    selector,
    messageId,
  }) {
    return this.SelectorListenerCtor
      .on(selector)
      .by(messageId)
  }

  /**
   * get: Constructor of this class.
   *
   * @returns {typeof SelectorListenerCtorsBuilder} Constructor of this class.
   */
  get Ctor () {
    return /** @type {typeof SelectorListenerCtorsBuilder} */ (this.constructor)
  }

  /**
   * Build the listener classes of the rule, in the order of the lookup.
   *
   * @returns {Array<typeof SelectorListener>} Listener classes.
   * @public
   */
  buildListenerCtors () {
    return Object.keys(this.messageSelectorLookup)
      .map(it => this.Ctor.inflateListenerCtor({
        messageId: it,
        selector: this.messageSelectorLookup[it],
      }))
  }
}
