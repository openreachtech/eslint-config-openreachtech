describe('OtherName', () => { // ✅ exempted `@ort/jest/require-top-level-describe`
  describe('alpha', () => {
    test('beta', () => {
      expect(true)
        .toBe(true)
    })
  })
})
