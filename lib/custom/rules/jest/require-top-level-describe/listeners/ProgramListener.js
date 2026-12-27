import BaseListener from '../../../../listeners/BaseListener.js'

import ClassFilenameInspector from '../../inspectors/ClassFilenameInspector.js'
import DescribeNodeInspector from '../../inspectors/DescribeNodeInspector.js'

/**
 * Listener of a test file whose name is a class name in `PascalCase`.
 *
 * It reports each top-level `describe()` that is not named with the file name.
 */
export default class ProgramListener extends BaseListener {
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
   * @template {X extends typeof ProgramListener ? X : never} T, X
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
    return 'Program'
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
   * @returns {typeof ProgramListener} Constructor of this class.
   */
  get Ctor () {
    return /** @type {typeof ProgramListener} */ (this.constructor)
  }

  /**
   * @override
   * @param {{
   *   node: import('estree').Program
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

    this.reportMisnamedDescribes({
      programNode: node,
    })
  }

  /**
   * Report each top-level `describe()` that is not named with the file name.
   * It reports the misnamed `describe()` calls themselves.
   *
   * @param {{
   *   programNode: import('estree').Program
   * }} params - Parameters.
   * @returns {void}
   */
  reportMisnamedDescribes ({
    programNode,
  }) {
    const nodes = this.extractMisnamedDescribeNodes({
      programNode,
    })

    nodes.forEach(it => {
      this.invokeReport({
        node: it,
        messageId: 'misnamedDescribe',
        data: {
          name: this.describeNodeInspector.extractNameText({
            describeNode: it,
          }),
        },
      })
    })
  }

  /**
   * Extract the top-level `describe()` calls that are not named with the file name.
   *
   * @param {{
   *   programNode: import('estree').Program
   * }} params - Parameters.
   * @returns {Array<import('estree').CallExpression>} Misnamed `describe()` calls.
   */
  extractMisnamedDescribeNodes ({
    programNode,
  }) {
    const nodes = this.extractTopLevelDescribeNodes({
      programNode,
    })

    return nodes.filter(it =>
      !this.isNamedWithFilename({
        describeNode: it,
      })
    )
  }

  /**
   * Extract the `describe()` calls that stand as statements at the top level of the program.
   *
   * @param {{
   *   programNode: import('estree').Program
   * }} params - Parameters.
   * @returns {Array<import('estree').CallExpression>} `describe()` calls at the top level.
   */
  extractTopLevelDescribeNodes ({
    programNode,
  }) {
    return programNode.body
      .filter(it => it.type === 'ExpressionStatement')
      .map(it => it.expression)
      .filter(it => it.type === 'CallExpression')
      .filter(it =>
        it.callee.type === 'Identifier'
        && it.callee.name === 'describe'
      )
  }

  /**
   * Whether the `describe()` is named with the file name.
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
}
