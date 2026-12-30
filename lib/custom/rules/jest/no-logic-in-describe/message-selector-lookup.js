const DESCRIBE_CALL = [
  'CallExpression[callee.name="describe"]',
  'CallExpression[callee.object.name="describe"]',
  'CallExpression[callee.callee.object.name="describe"]',
  'CallExpression[callee.callee.object.object.name="describe"]',
].join(', ')

const HIGHER_ORDER_FUNCTION_NAME = [
  'map',
  'filter',
  'reduce',
  'reduceRight',
  'forEach',
  'flatMap',
  'some',
  'every',
  'find',
  'findIndex',
  'findLast',
  'findLastIndex',
  'sort',
  'toSorted',
].join('|')

/**
 * Each message selects the logic of the kind the message names anywhere under a `describe()`,
 * the body of a `test()` in it included.
 * The forms of the `describe()` are `describe()`, `describe.skip()`, `describe.each()()` and `describe.skip.each()()`.
 *
 * NOTE: ⚠️ A higher-order function is selected by the name of its method,
 * since a call with a function argument is not always one: `expect(() => {})` is not.
 */

export default {
  higherOrderFunctionInDescribe: `:matches(${DESCRIBE_CALL}) CallExpression[callee.type="MemberExpression"][callee.property.name=/^(?:${HIGHER_ORDER_FUNCTION_NAME})$/]`,
  ifStatementInDescribe: `:matches(${DESCRIBE_CALL}) IfStatement`,
  logicalAndInDescribe: `:matches(${DESCRIBE_CALL}) LogicalExpression[operator="&&"]`,
  logicalOrInDescribe: `:matches(${DESCRIBE_CALL}) LogicalExpression[operator="||"]`,
  nullishCoalescingInDescribe: `:matches(${DESCRIBE_CALL}) LogicalExpression[operator="??"]`,
  ternaryOperatorInDescribe: `:matches(${DESCRIBE_CALL}) ConditionalExpression`,
}
