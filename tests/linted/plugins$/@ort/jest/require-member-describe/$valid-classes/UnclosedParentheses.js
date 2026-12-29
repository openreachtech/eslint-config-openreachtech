describe('UnclosedParentheses', () => {
  describe('#methodName(', () => { // ❌ `@ort/jest/require-member-describe`
    test('alpha', () => {
      expect(true)
        .toBe(true)
    })
  })
})
