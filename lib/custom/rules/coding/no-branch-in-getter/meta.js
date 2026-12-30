/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Prohibit a branch statement in a getter',
  },
  schema: [],
  messages: {
    branchByIfStatement: 'Do not use `if` statements in getter',
    branchByConditionalExpression: 'Do not use ternary operator in getter',
    branchBySwitchStatement: 'Do not use `switch` statements in getter',
  },
}
