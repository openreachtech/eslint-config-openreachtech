describe('alpha', () => {
  const beta = 'gamma'
  const delta = 'epsilon'
  const zeta = beta // ❌ `@ort/jest/no-logic-in-describe`
    && delta

  test('eta', () => {
    expect(zeta)
      .toBe('epsilon')
  })
})
