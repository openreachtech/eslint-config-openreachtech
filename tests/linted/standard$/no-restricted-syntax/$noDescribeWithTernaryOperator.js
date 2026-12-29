/* eslint-disable no-unused-vars */
/* eslint-disable @ort/jest/no-logic-in-describe */

describe('no ternary operator in describe()', () => {
  const condition = true

  const expected = condition // ❌ { selector: 'CallExpression[callee.name="describe"] ConditionalExpression' } of `no-restricted-syntax`
    ? 'alpha'
    : 'beta'
})
