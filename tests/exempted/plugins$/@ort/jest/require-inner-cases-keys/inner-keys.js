const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => {
  const valueCases = [
    {
      value: 'gamma', // ✅ exempted `@ort/jest/require-inner-cases-keys`
      expected: 'delta',
    },
  ]

  test.each(valueCases)('value: $value', ({ value, expected }) => {
    expect([value, expected])
      .not
      .toContain(input)
  })
})
