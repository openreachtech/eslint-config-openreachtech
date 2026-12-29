import BaseListener from '../../../../listeners/BaseListener.js'

import ClassFilenameInspector from '../../inspectors/ClassFilenameInspector.js'
import DescribeNodeInspector from '../../inspectors/DescribeNodeInspector.js'

const SELECTOR = [
  'Program',
  'ExpressionStatement',
  'CallExpression[callee.name="describe"]',
  ':function',
  'BlockStatement',
  'ExpressionStatement',
  'CallExpression[callee.name="describe"]',
].join('>')

const MEMBER_DESCRIBE_NAME_REGEX = /^(?:constructor|inheritance|[#.](?:[A-Za-z_$][\w$]*\(\)|(?:get|set):[A-Za-z_$][\w$]*|[A-Za-z_$][\w$]*))$/u

/**
 * Listener of the second-level `describe()` of a test file whose name is a class name in `PascalCase`.
 *
 * It reports the `describe()` whose name is not a member notation,
 * `constructor` or `inheritance`.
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

    if (this.isAllowedSecondLevelDescribeName({
      describeNode: node,
    })) {
      return
    }

    this.reportMisnamedMemberDescribe({
      describeNode: node,
    })
  }

  /**
   * Whether the name of the `describe()` is allowed at the second level:
   * a member notation, `constructor` or `inheritance`.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {boolean} `true` if the first argument is a string literal of an allowed name.
   */
  isAllowedSecondLevelDescribeName ({
    describeNode,
  }) {
    const name = this.describeNodeInspector.extractNameValue({
      describeNode,
    })

    if (name === null) {
      return false
    }

    return MEMBER_DESCRIBE_NAME_REGEX.test(name)
  }

  /**
   * Report the `describe()` whose name is not a member notation.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {void}
   */
  reportMisnamedMemberDescribe ({
    describeNode,
  }) {
    this.invokeReport({
      node: describeNode,
      messageId: 'misnamedMemberDescribe',
      data: {
        name: this.describeNodeInspector.extractNameText({
          describeNode,
        }),
      },
    })
  }
}
