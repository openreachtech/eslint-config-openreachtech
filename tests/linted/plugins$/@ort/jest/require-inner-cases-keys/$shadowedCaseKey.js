const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => {
  const valueCases = [
    {
      value: 'gamma',
      input: 'delta', // ❌ `@ort/jest/require-inner-cases-keys`
    },
  ]

  test.each(valueCases)('value: $value', ({ value }) => {
    expect(value)
      .not
      .toBe(input)
  })
})
