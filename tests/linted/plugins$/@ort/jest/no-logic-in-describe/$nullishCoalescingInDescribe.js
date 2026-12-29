describe('alpha', () => {
  const beta = null
  const gamma = 'delta'
  const epsilon = beta // ❌ `@ort/jest/no-logic-in-describe`
    ?? gamma

  test('zeta', () => {
    expect(epsilon)
      .toBe('delta')
  })
})
