import { BoundCtorRegistry } from '@openreachtech/mentsu-bound-ctor-registry'

import BaseListener from './BaseListener.js'

/**
 * Listener that reports every node its selector matches, with its message.
 *
 * It is not run as it is: `.on()` binds the selector and `.by()` binds the message, each returning a derived class.
 */
export default class SelectorListener extends BaseListener {
  /**
   * Inflator method: bind the selector to a derived class.
   *
   * @param {string} selector - Selector to bind.
   * @returns {typeof SelectorListener} Derived class that binds the selector.
   * @public
   */
  static on (selector) {
    const registry = BoundCtorRegistry.create({
      BaseCtor: this,
    })

    return /** @type {typeof SelectorListener} */ (
      registry.ensureBoundCtor({
        bindings: [
          selector,
        ],
        deriver: this.defineDeriverForSelector({
          selector,
        }),
      })
    )
  }

  /**
   * Inflator method: bind the message ID the message is made by, to a derived class.
   *
   * @param {string} messageId - Message ID to bind.
   * @returns {typeof SelectorListener} Derived class that binds the message ID.
   * @public
   */
  static by (messageId) {
    const registry = BoundCtorRegistry.create({
      BaseCtor: this,
    })

    return /** @type {typeof SelectorListener} */ (
      registry.ensureBoundCtor({
        bindings: [
          messageId,
        ],
        deriver: this.defineDeriverForMessageId({
          messageId,
        }),
      })
    )
  }

  /**
   * get: Message ID this listener reports with.
   *
   * @abstract
   * @returns {string} Message ID in `meta.messages` of the rule.
   * @throws {Error} If the getter is not overridden by the derived class `.by()` returns.
   */
  static get messageId () {
    throw new Error(`${this.name}.get:messageId must be inherited`)
  }

  /**
   * Define the deriver that binds the selector.
   *
   * @param {{
   *   selector: string
   * }} params - Parameters.
   * @returns {({ Ctor }: { Ctor: new (...args: Array<*>) => * }) => typeof SelectorListener} Deriver of the registry.
   */
  static defineDeriverForSelector ({
    selector,
  }) {
    return ({ Ctor }) => class extends /** @type {typeof SelectorListener} */ (Ctor) {
      /** @override */
      static get selector () {
        return selector
      }
    }
  }

  /**
   * Define the deriver that binds the message ID.
   *
   * @param {{
   *   messageId: string
   * }} params - Parameters.
   * @returns {({ Ctor }: { Ctor: new (...args: Array<*>) => * }) => typeof SelectorListener} Deriver of the registry.
   */
  static defineDeriverForMessageId ({
    messageId,
  }) {
    return ({ Ctor }) => class extends /** @type {typeof SelectorListener} */ (Ctor) {
      /** @override */
      static get messageId () {
        return messageId
      }
    }
  }

  /** @override */
  get Ctor () {
    return /** @type {typeof SelectorListener} */ (this.constructor)
  }

  /**
   * @override
   * @param {{
   *   node: ESLintType.Node
   * }} params - Parameters.
   * @returns {void}
   * @public
   */
  reportLint ({
    node,
  }) {
    this.invokeReport({
      node,
      messageId: this.Ctor.messageId,
    })
  }
}
