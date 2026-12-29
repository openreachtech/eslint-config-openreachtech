describe('alpha', () => {
  const cases = [
    'beta', // ❌ `@ort/jest/require-object-cases`
    'gamma',
  ]

  test.each(cases)('input: %s', input => {
    expect(input)
      .toBe(input)
  })
})
