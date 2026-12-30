/**
 * Each message selects the branch statement of the kind the message names inside a getter.
 *
 * NOTE: ⚠️ The branch inside a function nested in the getter is excluded,
 * since it belongs to that function.
 */

export default {
  branchByIfStatement: [
    'MethodDefinition[kind="get"]',
    'IfStatement:not(MethodDefinition[kind="get"] > FunctionExpression :function IfStatement)',
  ].join(' '),

  branchByConditionalExpression: [
    'MethodDefinition[kind="get"]',
    'ConditionalExpression:not(MethodDefinition[kind="get"] > FunctionExpression :function ConditionalExpression)',
  ].join(' '),

  branchBySwitchStatement: [
    'MethodDefinition[kind="get"]',
    'SwitchStatement:not(MethodDefinition[kind="get"] > FunctionExpression :function SwitchStatement)',
  ].join(' '),
}
