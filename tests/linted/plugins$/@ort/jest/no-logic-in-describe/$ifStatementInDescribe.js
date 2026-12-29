/* eslint-disable no-restricted-syntax */

describe('alpha', () => {
  const beta = 1

  if (beta) { // ❌ `@ort/jest/no-logic-in-describe`
    test('gamma', () => {
      expect(beta)
        .toBe(1)
    })
  }
})
