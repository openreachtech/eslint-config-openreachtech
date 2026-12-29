const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => {
  const rows = [
    { value: 'gamma' },
    { value: 'delta' },
  ]

  test.each(rows)('value: $value', ({ value }) => { // ❌ `@ort/jest/require-cases-name`
    expect(value)
      .not
      .toBe(input)
  })
})
