const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => { // ✅ exempted `@ort/jest/require-cases-name`
  const valueCases = [
    { value: 'gamma' },
    { value: 'delta' },
  ]

  test.each(valueCases)('value: $value', ({ value }) => { // ✅ exempted `@ort/jest/require-cases-name`
    expect(value)
      .not
      .toBe(input)
  })
})
