describe('alpha', () => {
  describe('OtherName', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('beta', () => {
      expect(true)
        .toBe(true)
    })
  })
})
