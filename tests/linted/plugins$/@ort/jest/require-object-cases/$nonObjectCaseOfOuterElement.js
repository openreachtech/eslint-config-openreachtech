const cases = [
  {
    input: 'alpha',
    valueCases: [
      'beta', // ❌ `@ort/jest/require-object-cases`
    ],
  },
]

describe.each(cases)('input: $input', ({ input, valueCases }) => {
  test.each(valueCases)('value: %s', value => {
    expect(value)
      .not
      .toBe(input)
  })
})
