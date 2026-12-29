import BaseListener from '../../../../listeners/BaseListener.js'

import ClassFilenameInspector from '../../inspectors/ClassFilenameInspector.js'
import DescribeNodeInspector from '../../inspectors/DescribeNodeInspector.js'

const SELECTOR = [
  'Program',
  'ExpressionStatement',
  'CallExpression[callee.name="describe"]',
].join('>')

/**
 * Listener of the top-level `describe()` of a test file whose name is a class name in `PascalCase`.
 *
 * It reports the `describe()` named with the class name
 * that holds no member `describe()`, and every member `describe()` after the first one.
 */
export default class CallExpressionListener extends BaseListener {
  /**
   * Constructor.
   *
   * @param {{
   *   meta: ESLintType.RuleMeta
   *   context: ESLintType.RuleContext
   *   classFilenameInspector: ClassFilenameInspector
   *   describeNodeInspector: DescribeNodeInspector
   * }} params - Parameters of constructor.
   */
  constructor ({
    meta,
    context,

    classFilenameInspector,
    describeNodeInspector,
  }) {
    super({
      meta,
      context,
    })

    this.classFilenameInspector = classFilenameInspector
    this.describeNodeInspector = describeNodeInspector
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof CallExpressionListener ? X : never} T, X
   * @param {{
   *   meta: ESLintType.RuleMeta
   *   context: ESLintType.RuleContext
   *   classFilenameInspector?: ClassFilenameInspector
   *   describeNodeInspector?: DescribeNodeInspector
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    meta,
    context,

    classFilenameInspector = this.createClassFilenameInspector({
      filename: context.filename,
    }),
    describeNodeInspector = this.createDescribeNodeInspector({
      sourceCode: context.sourceCode,
    }),
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        meta,
        context,

        classFilenameInspector,
        describeNodeInspector,
      })
    )
  }

  /** @override */
  static get selector () {
    return SELECTOR
  }

  /**
   * get: Constructor of the inspector of the file name.
   *
   * @returns {typeof ClassFilenameInspector} Constructor of the inspector.
   */
  static get ClassFilenameInspectorCtor () {
    return ClassFilenameInspector
  }

  /**
   * get: Constructor of the inspector of the node of a `describe()` call.
   *
   * @returns {typeof DescribeNodeInspector} Constructor of the inspector.
   */
  static get DescribeNodeInspectorCtor () {
    return DescribeNodeInspector
  }

  /**
   * Create the inspector of the file name.
   *
   * @param {{
   *   filename: string
   * }} params - Parameters.
   * @returns {ClassFilenameInspector} Inspector of the file name.
   */
  static createClassFilenameInspector ({
    filename,
  }) {
    return this.ClassFilenameInspectorCtor.create({
      filename,
    })
  }

  /**
   * Create the inspector of the node of a `describe()` call.
   *
   * @param {{
   *   sourceCode: ESLintType.RuleContext['sourceCode']
   * }} params - Parameters.
   * @returns {DescribeNodeInspector} Inspector of the node.
   */
  static createDescribeNodeInspector ({
    sourceCode,
  }) {
    return this.DescribeNodeInspectorCtor.create({
      sourceCode,
    })
  }

  /**
   * get: Constructor of this class.
   *
   * @override
   * @returns {typeof CallExpressionListener} Constructor of this class.
   */
  get Ctor () {
    return /** @type {typeof CallExpressionListener} */ (this.constructor)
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
    if (this.classFilenameInspector.isInvalidFilename()) {
      return
    }

    if (!this.isNamedWithFilename({
      describeNode: node,
    })) {
      return
    }

    this.reportMissingMemberDescribe({
      describeNode: node,
    })
    this.reportMultipleMemberDescribes({
      describeNode: node,
    })
  }

  /**
   * Whether the `describe()` is named with the file name.
   * A `describe()` named otherwise is reported by `@ort/jest/require-top-level-describe`.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {boolean} `true` if the first argument is a string literal equal to the file name.
   */
  isNamedWithFilename ({
    describeNode,
  }) {
    const name = this.describeNodeInspector.extractNameValue({
      describeNode,
    })

    return name === this.classFilenameInspector.extractBasename()
  }

  /**
   * Report the class `describe()` that holds no member `describe()`.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {void}
   */
  reportMissingMemberDescribe ({
    describeNode,
  }) {
    const memberDescribeNodes = this.extractMemberDescribeNodes({
      describeNode,
    })

    if (memberDescribeNodes.length > 0) {
      return
    }

    this.invokeReport({
      node: describeNode,
      messageId: 'missingMemberDescribe',
    })
  }

  /**
   * Report every member `describe()` after the first one.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {void}
   */
  reportMultipleMemberDescribes ({
    describeNode,
  }) {
    const [
      , // The first member `describe()` stays.
      ...surplusNodes
    ] = this.extractMemberDescribeNodes({
      describeNode,
    })

    surplusNodes.forEach(it => {
      this.invokeReport({
        node: it,
        messageId: 'multipleMemberDescribes',
      })
    })
  }

  /**
   * Extract the `describe()` calls that stand as statements directly in the function of the class `describe()`.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {Array<import('estree').CallExpression>} Member `describe()` calls.
   */
  extractMemberDescribeNodes ({
    describeNode,
  }) {
    const [
      , // The name is not under inspection.
      describeFunction,
    ] = describeNode.arguments

    if (
      describeFunction?.type !== 'ArrowFunctionExpression'
      && describeFunction?.type !== 'FunctionExpression'
    ) {
      return []
    }

    if (describeFunction.body.type !== 'BlockStatement') {
      return []
    }

    return describeFunction.body.body
      .filter(it => it.type === 'ExpressionStatement')
      .map(it => it.expression)
      .filter(it => it.type === 'CallExpression')
      .filter(it =>
        it.callee.type === 'Identifier'
        && it.callee.name === 'describe'
      )
  }
}
