import BaseListener from '../../../../listeners/BaseListener.js'

const JEST_BLOCK_REGEX = /^(?:describe|test|beforeAll|beforeEach|afterAll|afterEach)(?=[.(])/u

/**
 * Listener of the statement of a jest block: `describe()`, `test()` or a hook.
 *
 * It reports the block that has a sibling statement without a blank line between them.
 * A blank line before it is required where the block follows a statement,
 * and a blank line after it is required where the block precedes a statement that is not a block.
 * The pair of two blocks is reported once, by the later one.
 */
export default class ExpressionStatementListener extends BaseListener {
  /** @override */
  static get selector () {
    return 'ExpressionStatement'
  }

  /**
   * get: Constructor of this class.
   *
   * @override
   * @returns {typeof ExpressionStatementListener} Constructor of this class.
   */
  get Ctor () {
    return /** @type {typeof ExpressionStatementListener} */ (this.constructor)
  }

  /**
   * @override
   * @param {{
   *   node: import('estree').ExpressionStatement
   * }} params - Parameters.
   * @returns {void}
   * @public
   */
  reportLint ({
    node,
  }) {
    const name = this.extractBlockName({
      node,
    })

    if (name === null) {
      return
    }

    this.reportMissingPaddingBefore({
      statementNode: node,
      name,
    })
    this.reportMissingPaddingAfter({
      statementNode: node,
      name,
    })
  }

  /**
   * Extract the name of the jest block the node stands for.
   *
   * @param {{
   *   node: import('estree').Node
   * }} params - Parameters.
   * @returns {string | null} `describe`, `test` or the name of a hook. `null` if the node is not a jest block.
   */
  extractBlockName ({
    node,
  }) {
    if (node.type !== 'ExpressionStatement') {
      return null
    }

    const matched = JEST_BLOCK_REGEX.exec(
      this.sourceCode.getText(node)
    )

    if (!matched) {
      return null
    }

    const [
      name,
    ] = matched

    return name
  }

  /**
   * Report the block that has no padding between it and the statement before it.
   *
   * @param {{
   *   statementNode: import('estree').ExpressionStatement
   *   name: string
   * }} params - Parameters.
   * @returns {void}
   */
  reportMissingPaddingBefore ({
    statementNode,
    name,
  }) {
    const previousNode = this.extractPreviousNode({
      statementNode,
    })

    if (previousNode === null) {
      return
    }

    if (this.hasPaddingBetween({
      previousNode,
      nextNode: statementNode,
    })) {
      return
    }

    this.invokeReport({
      node: statementNode,
      messageId: 'missingPadding',
      data: {
        name,
        position: 'before',
      },
    })
  }

  /**
   * Report the block that has no padding between it and the statement after it.
   * Where the statement after it is a block too, the block after it reports the pair.
   *
   * @param {{
   *   statementNode: import('estree').ExpressionStatement
   *   name: string
   * }} params - Parameters.
   * @returns {void}
   */
  reportMissingPaddingAfter ({
    statementNode,
    name,
  }) {
    const nextNode = this.extractNextNode({
      statementNode,
    })

    if (nextNode === null) {
      return
    }

    const nextBlockName = this.extractBlockName({
      node: nextNode,
    })

    if (nextBlockName !== null) {
      return
    }

    if (this.hasPaddingBetween({
      previousNode: statementNode,
      nextNode,
    })) {
      return
    }

    this.invokeReport({
      node: statementNode,
      messageId: 'missingPadding',
      data: {
        name,
        position: 'after',
      },
    })
  }

  /**
   * Extract the statement just before the statement in the same body.
   *
   * @param {{
   *   statementNode: import('estree').ExpressionStatement
   * }} params - Parameters.
   * @returns {import('estree').Node | null} Previous statement. `null` if the statement is the first one.
   */
  extractPreviousNode ({
    statementNode,
  }) {
    const siblingNodes = this.extractSiblingNodes({
      statementNode,
    })
    const index = siblingNodes.indexOf(statementNode)

    const [
      previousNode = null,
    ] = siblingNodes.slice(index - 1, index)

    return previousNode
  }

  /**
   * Extract the statement just after the statement in the same body.
   *
   * @param {{
   *   statementNode: import('estree').ExpressionStatement
   * }} params - Parameters.
   * @returns {import('estree').Node | null} Next statement. `null` if the statement is the last one.
   */
  extractNextNode ({
    statementNode,
  }) {
    const siblingNodes = this.extractSiblingNodes({
      statementNode,
    })
    const index = siblingNodes.indexOf(statementNode)

    const [
      nextNode = null,
    ] = siblingNodes.slice(index + 1, index + 2)

    return nextNode
  }

  /**
   * Extract the statements of the body the statement stands in.
   *
   * @param {{
   *   statementNode: import('estree').ExpressionStatement
   * }} params - Parameters.
   * @returns {Array<import('estree').Node>} Statements of the body. Empty if the statement stands in no body.
   */
  extractSiblingNodes ({
    statementNode,
  }) {
    const parentNode = /** @type {import('estree').Node & import('eslint').Rule.NodeParentExtension} */ (statementNode)
      .parent

    if (
      parentNode.type !== 'Program'
      && parentNode.type !== 'BlockStatement'
    ) {
      return []
    }

    return parentNode.body
  }

  /**
   * Whether a blank line stands between the two statements.
   * A comment between them does not matter; a blank line before or after it counts.
   *
   * @param {{
   *   previousNode: import('estree').Node
   *   nextNode: import('estree').Node
   * }} params - Parameters.
   * @returns {boolean} `true` if a blank line stands between the two statements.
   */
  hasPaddingBetween ({
    previousNode,
    nextNode,
  }) {
    const previousLocation = this.sourceCode.getLoc(previousNode)
    const nextLocation = this.sourceCode.getLoc(nextNode)

    return this.sourceCode.lines
      .slice(previousLocation.end.line, nextLocation.start.line - 1)
      .some(it => it.trim() === '')
  }
}
