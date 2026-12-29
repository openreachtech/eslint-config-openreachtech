const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => { // ✅ exempted `@ort/jest/no-tagged-template-each`
  const valueCases = [
    { value: 'gamma' },
    { value: 'delta' },
  ]

  test.each(valueCases)('value: $value', ({ value }) => {
    expect(String.raw `${value}`) // ✅ exempted `@ort/jest/no-tagged-template-each`
      .not
      .toBe(input)
  })
})
