describe('require-test-each-in-describe-each', () => {
  const cases = [
    { input: 'alpha' },
    { input: 'beta' },
  ]

  describe.each(cases)('without test', () => { // ❌ `@ort/jest/require-test-each-in-describe-each`
    test('alpha', () => {
      expect(true)
        .toBe(true)
    })
  })

  describe.each(cases)('with only describe', () => { // ❌ `@ort/jest/require-test-each-in-describe-each`
    describe('beta', () => {
      test('gamma', () => {
        expect(true)
          .toBe(true)
      })
    })
  })
})
