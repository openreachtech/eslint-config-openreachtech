/**
 * Each message selects the `await` inside a logical expression of the operator the message names,
 * whether it stands as the operand itself or deeper in the operand.
 */

export default {
  awaitAsAndOperand: 'LogicalExpression[operator="&&"] AwaitExpression',
  awaitAsOrOperand: 'LogicalExpression[operator="||"] AwaitExpression',
  awaitAsNullishOperand: 'LogicalExpression[operator="??"] AwaitExpression',
}
