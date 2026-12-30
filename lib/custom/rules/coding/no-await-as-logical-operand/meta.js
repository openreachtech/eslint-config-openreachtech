/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Prohibit an await as an operand of a logical expression',
  },
  schema: [],
  messages: {
    awaitAsAndOperand: 'Do not use `await` as operand of `&&`',
    awaitAsOrOperand: 'Do not use `await` as operand of `||`',
    awaitAsNullishOperand: 'Do not use `await` as operand of `??`',
  },
}
