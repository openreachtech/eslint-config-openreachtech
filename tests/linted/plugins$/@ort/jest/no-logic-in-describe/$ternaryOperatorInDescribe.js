/* eslint-disable no-restricted-syntax */

describe('alpha', () => {
  const beta = 1
  const gamma = beta // ❌ `@ort/jest/no-logic-in-describe`
    ? 'delta'
    : 'epsilon'

  test('zeta', () => {
    expect(gamma)
      .toBe('delta')
  })
})
