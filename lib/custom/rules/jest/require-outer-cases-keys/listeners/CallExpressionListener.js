import BaseListener from '../../../../listeners/BaseListener.js'

import EachNodeInspector from '../../inspectors/EachNodeInspector.js'

const EACH_CALL = `:matches(${[
  'CallExpression[callee.property.name="each"][callee.object.name=/^(?:describe|test)$/]',
  'CallExpression[callee.property.name="each"][callee.object.object.name=/^(?:describe|test)$/]',
].join(', ')})`
const INNER_SCOPE = `:matches(${[
  'CallExpression[callee.callee.property.name="each"]',
  'CallExpression[callee.tag.property.name="each"]',
].join(', ')}) > :function`

const CASE_KEY_REGEX = /^(?:label|override|input|tally|expected|.+Cases)$/u

/**
 * Listener of an outermost `each()` call. It reports the keys of its cases that are not allowed.
 */
export default class CallExpressionListener extends BaseListener {
  /**
   * Constructor.
   *
   * @param {{
   *   meta: ESLintType.RuleMeta
   *   context: ESLintType.RuleContext
   *   eachNodeInspector: EachNodeInspector
   *   reportedNodes: WeakSet<import('estree').Node>
   * }} params - Parameters of constructor.
   */
  constructor ({
    meta,
    context,

    eachNodeInspector,
    reportedNodes,
  }) {
    super({
      meta,
      context,
    })

    this.eachNodeInspector = eachNodeInspector
    this.reportedNodes = reportedNodes
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof CallExpressionListener ? X : never} T, X
   * @param {{
   *   meta: ESLintType.RuleMeta
   *   context: ESLintType.RuleContext
   *   eachNodeInspector?: EachNodeInspector
   *   reportedNodes?: WeakSet<import('estree').Node>
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    meta,
    context,

    eachNodeInspector = this.createEachNodeInspector({
      sourceCode: context.sourceCode,
    }),
    reportedNodes = new WeakSet(),
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        meta,
        context,

        eachNodeInspector,
        reportedNodes,
      })
    )
  }

  /** @override */
  static get selector () {
    return `${EACH_CALL}:not(${INNER_SCOPE} CallExpression)`
  }

  /**
   * get: Constructor of the inspector of the node of an `each()` call.
   *
   * @returns {typeof EachNodeInspector} Constructor of the inspector.
   */
  static get EachNodeInspectorCtor () {
    return EachNodeInspector
  }

  /**
   * Create the inspector of the node of an `each()` call.
   *
   * @param {{
   *   sourceCode: ESLintType.RuleContext['sourceCode']
   * }} params - Parameters.
   * @returns {EachNodeInspector} Inspector of the node.
   */
  static createEachNodeInspector ({
    sourceCode,
  }) {
    return this.EachNodeInspectorCtor.create({
      sourceCode,
    })
  }

  /**
   * @override
   * @param {{
   *   node: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {void}
   * @public
   */
  reportLint ({
    node,
  }) {
    this.extractUnknownPropertyNodes({
      eachNode: node,
    })
      .forEach(it => {
        this.reportOnce({
          node: it,
          messageId: 'unknownCaseKey',
          data: {
            key: this.eachNodeInspector.extractKeyName({
              propertyNode: it,
            }),
          },
        })
      })
  }

  /**
   * Extract the properties of the cases whose key is not allowed.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {Array<import('estree').Property>} Properties of an unknown key.
   */
  extractUnknownPropertyNodes ({
    eachNode,
  }) {
    return this.eachNodeInspector.extractElementNodes({
      eachNode,
    })
      .flatMap(it => this.eachNodeInspector.extractPropertyNodes({
        elementNode: it,
      }))
      .filter(it =>
        !CASE_KEY_REGEX.test(
          this.eachNodeInspector.extractKeyName({
            propertyNode: it,
          })
        )
      )
  }

  /**
   * Report the node unless it is reported already, since two `each()` calls can share an array.
   *
   * @param {{
   *   node: import('estree').Node
   *   messageId: string
   *   data?: Record<string, string>
   * }} params - Parameters.
   * @returns {void}
   */
  reportOnce ({
    node,
    messageId,
    data = {},
  }) {
    if (this.reportedNodes.has(node)) {
      return
    }

    this.reportedNodes.add(node)
    this.invokeReport({
      node,
      messageId,
      data,
    })
  }
}
