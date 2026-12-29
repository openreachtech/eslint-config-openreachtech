describe('alpha', () => {
  const cases = [
    { input: 'beta' }, // ✅ exempted `@ort/jest/require-object-cases`
    { input: 'gamma' },
  ]

  test.each(cases)('input: $input', ({ input }) => {
    const received = ['delta', 'epsilon'] // ✅ exempted `@ort/jest/require-object-cases`

    expect(received)
      .not
      .toContain(input)
  })
})
