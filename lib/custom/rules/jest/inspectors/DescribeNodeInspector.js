/**
 * Inspector of the node of a `describe()` call.
 *
 * It answers what the name argument of a given node is,
 * and decides nothing about whether the name is right.
 */
export default class DescribeNodeInspector {
  /**
   * Constructor.
   *
   * @param {{
   *   sourceCode: ESLintType.RuleContext['sourceCode']
   * }} params - Parameters of constructor.
   */
  constructor ({
    sourceCode,
  }) {
    this.sourceCode = sourceCode
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof DescribeNodeInspector ? X : never} T, X
   * @param {{
   *   sourceCode: ESLintType.RuleContext['sourceCode']
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    sourceCode,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        sourceCode,
      })
    )
  }

  /**
   * Extract the source text of the name argument.
   * `nothing` stands for a call without a name.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {string} Source text of the name argument.
   * @public
   */
  extractNameText ({
    describeNode,
  }) {
    const [
      name,
    ] = describeNode.arguments

    if (!name) {
      return 'nothing'
    }

    return this.sourceCode.getText(name)
  }

  /**
   * Extract the value of the name argument.
   *
   * @param {{
   *   describeNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {string | null} Value of the name if it is a string literal, otherwise `null`.
   * @public
   */
  extractNameValue ({
    describeNode,
  }) {
    const [
      name,
    ] = describeNode.arguments

    if (!name) {
      return null
    }

    if (name.type !== 'Literal') {
      return null
    }

    if (typeof name.value !== 'string') {
      return null
    }

    return name.value
  }
}
