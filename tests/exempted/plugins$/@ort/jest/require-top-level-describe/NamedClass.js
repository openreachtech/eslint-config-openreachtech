describe('NamedClass', () => { // ✅ exempted `@ort/jest/require-top-level-describe`
  describe('#alpha()', () => {
    test('beta', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => { // ✅ exempted `@ort/jest/require-top-level-describe`
  describe('#gamma()', () => {
    test('delta', () => {
      expect(true)
        .toBe(true)
    })
  })
})
