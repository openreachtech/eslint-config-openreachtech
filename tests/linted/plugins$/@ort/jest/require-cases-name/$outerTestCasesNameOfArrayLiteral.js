describe('alpha', () => {
  test.each([ // ❌ `@ort/jest/require-cases-name`
    { input: 'beta' },
    { input: 'gamma' },
  ])('input: $input', ({ input }) => {
    expect(input)
      .toBe(input)
  })
})
