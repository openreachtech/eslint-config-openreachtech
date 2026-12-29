const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => {
  const valueCases = [
    'gamma', // ❌ `@ort/jest/require-object-cases`
    'delta',
  ]

  test.each(valueCases)('value: %s', value => {
    expect(value)
      .not
      .toBe(input)
  })
})
