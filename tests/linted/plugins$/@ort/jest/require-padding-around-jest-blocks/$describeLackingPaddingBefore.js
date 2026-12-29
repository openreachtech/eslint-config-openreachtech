describe('alpha', () => {
  describe('beta', () => {
    test('gamma', () => {
      expect(true)
        .toBe(true)
    })
  })
  describe('delta', () => { // ❌ `@ort/jest/require-padding-around-jest-blocks`
    test('epsilon', () => {
      expect(true)
        .toBe(true)
    })
  })
})
