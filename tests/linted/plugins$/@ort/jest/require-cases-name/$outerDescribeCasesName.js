const rows = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(rows)('input: $input', ({ input }) => { // ❌ `@ort/jest/require-cases-name`
  const valueCases = [
    { value: 'gamma' },
    { value: 'delta' },
  ]

  test.each(valueCases)('value: $value', ({ value }) => {
    expect(value)
      .not
      .toBe(input)
  })
})
