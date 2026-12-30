/**
 * Inspector of the node of an `each()` call, such as `test.each(cases)`.
 *
 * It answers what the array handed to the call holds,
 * and decides nothing about whether the array is right.
 */
export default class EachNodeInspector {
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
   * @template {X extends typeof EachNodeInspector ? X : never} T, X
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
   * Extract the name of the array handed to the `each()` call.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {string | null} Name of the variable handed to the call. `null` if it is not a variable.
   * @public
   */
  extractArrayName ({
    eachNode,
  }) {
    const [
      arrayNode,
    ] = eachNode.arguments

    if (arrayNode?.type !== 'Identifier') {
      return null
    }

    return arrayNode.name
  }

  /**
   * Extract the elements of the array handed to the `each()` call.
   * An array held by the elements of an outer case list, such as `betaCases`, is followed.
   * An array built elsewhere holds no element here.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {Array<import('estree').Node>} Elements of the array.
   * @public
   */
  extractElementNodes ({
    eachNode,
  }) {
    return this.deepExtractElementNodes({
      eachNode,
    })
  }

  /**
   * Extract the elements of the array handed to the `each()` call,
   * going up to the outer case list where the array is one of its properties.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {Array<import('estree').Node>} Elements of the array.
   */
  deepExtractElementNodes ({
    eachNode,
  }) {
    const [
      arrayNode,
    ] = eachNode.arguments

    if (arrayNode?.type === 'ArrayExpression') {
      return this.extractPresentElementNodes({
        arrayNode,
      })
    }

    if (arrayNode?.type !== 'Identifier') {
      return []
    }

    const variable = this.extractVariable({
      identifierNode: arrayNode,
    })

    if (!variable) {
      return []
    }

    const [
      definition,
    ] = variable.defs

    if (definition?.type === 'Variable') {
      return this.extractPresentElementNodes({
        arrayNode: definition.node.init,
      })
    }

    if (definition?.type !== 'Parameter') {
      return []
    }

    const ownerEachNode = this.extractOwnerEachNode({
      functionNode: definition.node,
    })

    if (!ownerEachNode) {
      return []
    }

    return this.deepExtractElementNodes({
      eachNode: ownerEachNode,
    })
      .flatMap(it => this.extractPropertyElementNodes({
        elementNode: it,
        key: variable.name,
      }))
  }

  /**
   * Extract the elements of an array literal, the holes left out.
   *
   * @param {{
   *   arrayNode: import('estree').Node | null | undefined
   * }} params - Parameters.
   * @returns {Array<import('estree').Node>} Elements. Empty if the node is not an array literal.
   */
  extractPresentElementNodes ({
    arrayNode,
  }) {
    if (arrayNode?.type !== 'ArrayExpression') {
      return []
    }

    return arrayNode.elements
      .filter(it => it !== null)
  }

  /**
   * Extract the variable the identifier refers to.
   *
   * @param {{
   *   identifierNode: import('estree').Identifier
   * }} params - Parameters.
   * @returns {import('eslint').Scope.Variable | null} Variable, `null` if it is not found.
   */
  extractVariable ({
    identifierNode,
  }) {
    const reference = this.sourceCode.getScope(identifierNode)
      .references
      .find(it => it.identifier === identifierNode)

    return reference?.resolved
      ?? null
  }

  /**
   * Extract the `each()` call whose function the node is.
   *
   * @param {{
   *   functionNode: import('estree').Node | undefined
   * }} params - Parameters.
   * @returns {import('estree').CallExpression | null} `each()` call, `null` if the node is not the function of one.
   */
  extractOwnerEachNode ({
    functionNode,
  }) {
    const {
      parent,
    } = /** @type {import('estree').Node & import('eslint').Rule.NodeParentExtension} */ (functionNode)

    if (
      parent?.type !== 'CallExpression'
      || !this.isEachInvocation({
        node: parent,
      })
    ) {
      return null
    }

    return /** @type {import('estree').CallExpression} */ (parent.callee)
  }

  /**
   * Extract the outermost `each()` call that holds the `each()` call in its function.
   *
   * @param {{
   *   eachNode: import('estree').CallExpression
   * }} params - Parameters.
   * @returns {import('estree').CallExpression | null} Outermost `each()` call, `null` if the call is outermost.
   * @public
   */
  extractOutermostEachNode ({
    eachNode,
  }) {
    const [
      invocationNode,
    ] = this.sourceCode.getAncestors(eachNode)
      .filter(it => this.isEachInvocation({
        node: it,
      }))
      .filter(it => /** @type {import('estree').CallExpression} */ (it).callee !== eachNode)

    if (!invocationNode) {
      return null
    }

    return /** @type {import('estree').CallExpression} */ (
      /** @type {import('estree').CallExpression} */ (invocationNode).callee
    )
  }

  /**
   * Whether the node is the call of the function an `each()` call returns.
   *
   * @param {{
   *   node: import('estree').Node
   * }} params - Parameters.
   * @returns {boolean} `true` if the node calls what an `each()` call returns.
   */
  isEachInvocation ({
    node,
  }) {
    if (node.type !== 'CallExpression') {
      return false
    }

    if (node.callee.type !== 'CallExpression') {
      return false
    }

    if (node.callee.callee.type !== 'MemberExpression') {
      return false
    }

    return node.callee.callee.property.type === 'Identifier'
      && node.callee.callee.property.name === 'each'
  }

  /**
   * Extract the elements of the array a property of the element holds.
   *
   * @param {{
   *   elementNode: import('estree').Node
   *   key: string
   * }} params - Parameters.
   * @returns {Array<import('estree').Node>} Elements. Empty if the element holds no array under the key.
   */
  extractPropertyElementNodes ({
    elementNode,
    key,
  }) {
    const [
      propertyNode,
    ] = this.extractPropertyNodes({
      elementNode,
    })
      .filter(it =>
        key === this.extractKeyName({
          propertyNode: it,
        })
      )

    return this.extractPresentElementNodes({
      arrayNode: propertyNode?.value,
    })
  }

  /**
   * Extract the properties of an object literal whose key is written in the source.
   *
   * @param {{
   *   elementNode: import('estree').Node
   * }} params - Parameters.
   * @returns {Array<import('estree').Property>} Properties. Empty if the node is not an object literal.
   * @public
   */
  extractPropertyNodes ({
    elementNode,
  }) {
    if (elementNode.type !== 'ObjectExpression') {
      return []
    }

    return elementNode.properties
      .filter(it => it.type === 'Property')
      .filter(it => !it.computed)
  }

  /**
   * Extract the name of the key of a property.
   *
   * @param {{
   *   propertyNode: import('estree').Property
   * }} params - Parameters.
   * @returns {string} Name of the key.
   * @public
   */
  extractKeyName ({
    propertyNode,
  }) {
    const {
      key,
    } = propertyNode

    if (key.type === 'Identifier') {
      return key.name
    }

    return String(
      /** @type {import('estree').Literal} */ (key).value
    )
  }
}
