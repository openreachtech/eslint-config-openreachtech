import BaseListener from '../../../../listeners/BaseListener.js'

import EachNodeInspector from '../../inspectors/EachNodeInspector.js'

const EACH_CALL = `:matches(${[
  'CallExpression[callee.property.name="each"][callee.object.name=/^(?:describe|test)$/]',
  'CallExpression[callee.property.name="each"][callee.object.object.name=/^(?:describe|test)$/]',
].join(', ')})`

/**
 * Listener of an `each()` call. It reports each element of its array that is not an object.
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
    return EACH_CALL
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
    this.eachNodeInspector.extractElementNodes({
      eachNode: node,
    })
      .filter(it => it.type !== 'ObjectExpression')
      .forEach(it => {
        this.reportOnce({
          node: it,
          messageId: 'nonObjectCase',
        })
      })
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
