describe('alpha', () => {
  describe('beta', () => { // ❌ `@ort/jest/require-padding-around-jest-blocks`
    test('gamma', () => {
      expect(true)
        .toBe(true)
    })
  })
  const delta = 1

  describe('epsilon', () => {
    test('zeta', () => {
      expect(delta)
        .toBe(1)
    })
  })
})
