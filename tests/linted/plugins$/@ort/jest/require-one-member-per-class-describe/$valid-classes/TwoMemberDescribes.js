describe('TwoMemberDescribes', () => {
  describe('#alpha()', () => {
    test('beta', () => {
      expect(true)
        .toBe(true)
    })
  })

  describe('#gamma()', () => { // ❌ `@ort/jest/require-one-member-per-class-describe`
    test('delta', () => {
      expect(true)
        .toBe(true)
    })
  })
})
