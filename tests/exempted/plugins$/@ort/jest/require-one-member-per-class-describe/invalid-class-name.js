describe('InvalidClassName', () => {
  describe('#alpha()', () => {
    test('beta', () => {
      expect(true)
        .toBe(true)
    })
  })

  describe('#gamma()', () => { // ✅ exempted `@ort/jest/require-one-member-per-class-describe`
    test('delta', () => {
      expect(true)
        .toBe(true)
    })
  })
})
