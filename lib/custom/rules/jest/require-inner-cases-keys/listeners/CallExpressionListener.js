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

const PREFIXED_CASES_REGEX = /^(.+)Cases$/u

/**
 * Listener of an inner `each()` call. It reports the keys of its cases that shadow those of the outermost cases, and the cases lacking the key their name says.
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
    return `${INNER_SCOPE} ${EACH_CALL}`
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
    this.reportShadowedCaseKeys({
      eachNode: node,
    })
    this.reportMissingPrefixKeys({
      eachNode: node,
    })
  }

  /**
   * Report the keys of the inner cases that the outermost cases use already.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {void}
   */
  reportShadowedCaseKeys ({
    eachNode,
  }) {
    const outerKeys = this.extractOuterKeys({
      eachNode,
    })
    const name = this.extractArrayLabel({
      eachNode,
    })

    this.eachNodeInspector.extractElementNodes({
      eachNode,
    })
      .flatMap(it => this.eachNodeInspector.extractPropertyNodes({
        elementNode: it,
      }))
      .filter(it =>
        outerKeys.includes(
          this.eachNodeInspector.extractKeyName({
            propertyNode: it,
          })
        )
      )
      .forEach(it => {
        this.reportOnce({
          node: it,
          messageId: 'shadowedCaseKey',
          data: {
            key: this.eachNodeInspector.extractKeyName({
              propertyNode: it,
            }),
            name,
          },
        })
      })
  }

  /**
   * Report the elements of `xxxxCases` that lack the key `xxxx`.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {void}
   */
  reportMissingPrefixKeys ({
    eachNode,
  }) {
    const name = this.extractArrayLabel({
      eachNode,
    })
    const matched = PREFIXED_CASES_REGEX.exec(name)

    if (!matched) {
      return
    }

    const [
      , // The whole name is not used.
      prefix,
    ] = matched

    this.eachNodeInspector.extractElementNodes({
      eachNode,
    })
      .filter(it => this.lacksKey({
        elementNode: it,
        key: prefix,
      }))
      .forEach(it => {
        this.reportOnce({
          node: it,
          messageId: 'missingPrefixKey',
          data: {
            name,
            key: prefix,
          },
        })
      })
  }

  /**
   * Extract the name of the inner cases to show in a message.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {string} Name of the variable, or `the inner cases` where the array is not a variable.
   */
  extractArrayLabel ({
    eachNode,
  }) {
    const name = this.eachNodeInspector.extractArrayName({
      eachNode,
    })

    if (name === null) {
      return 'the inner cases'
    }

    return name
  }

  /**
   * Extract the keys the outermost cases use.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {Array<string>} Keys of the outermost cases.
   */
  extractOuterKeys ({
    eachNode,
  }) {
    const outermostEachNode = this.eachNodeInspector.extractOutermostEachNode({
      eachNode,
    })

    if (!outermostEachNode) {
      return []
    }

    return this.eachNodeInspector.extractElementNodes({
      eachNode: outermostEachNode,
    })
      .flatMap(it => this.eachNodeInspector.extractPropertyNodes({
        elementNode: it,
      }))
      .map(it => this.eachNodeInspector.extractKeyName({
        propertyNode: it,
      }))
  }

  /**
   * Whether the element is an object that surely lacks the key.
   * An element that spreads another object may hold it.
   *
   * @param {{
   *   elementNode: import('estree').Node
   *   key: string
   * }} params - Parameters.
   * @returns {boolean} `true` if the element is an object without the key.
   */
  lacksKey ({
    elementNode,
    key,
  }) {
    if (elementNode.type !== 'ObjectExpression') {
      return false
    }

    if (elementNode.properties.some(it => it.type === 'SpreadElement')) {
      return false
    }

    return !this.eachNodeInspector.extractPropertyNodes({
      elementNode,
    })
      .some(it =>
        key === this.eachNodeInspector.extractKeyName({
          propertyNode: it,
        })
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
