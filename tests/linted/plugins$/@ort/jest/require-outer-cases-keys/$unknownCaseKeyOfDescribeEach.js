const cases = [
  { actual: 'alpha' }, // ❌ `@ort/jest/require-outer-cases-keys`
  { actual: 'beta' },
]

describe.each(cases)('actual: $actual', ({ actual }) => {
  const valueCases = [
    { value: 'gamma' },
  ]

  test.each(valueCases)('value: $value', ({ value }) => {
    expect(value)
      .not
      .toBe(actual)
  })
})
