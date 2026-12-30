/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Prohibit logic in a `describe()`',
  },
  schema: [],
  messages: {
    higherOrderFunctionInDescribe: 'Do not use higher-order functions in `describe()`: iterate with `expect.each()`',
    ifStatementInDescribe: 'Do not use `if` statements in `describe()`',
    logicalAndInDescribe: 'Do not use `&&` in `describe()`',
    logicalOrInDescribe: 'Do not use `||` in `describe()`',
    nullishCoalescingInDescribe: 'Do not use `??` in `describe()`',
    ternaryOperatorInDescribe: 'Do not use ternary operator in `describe()`',
  },
}
