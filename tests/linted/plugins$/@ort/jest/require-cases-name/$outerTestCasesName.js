describe('alpha', () => {
  const rows = [
    { input: 'beta' },
    { input: 'gamma' },
  ]

  test.each(rows)('input: $input', ({ input }) => { // ❌ `@ort/jest/require-cases-name`
    expect(input)
      .toBe(input)
  })
})
