const cases = [
  {
    tally: 'alpha',
    valueCases: [
      {
        value: 'beta',
        tally: 'gamma', // ❌ `@ort/jest/require-inner-cases-keys`
      },
    ],
  },
]

describe.each(cases)('tally: $tally', ({ tally, valueCases }) => {
  test.each(valueCases)('value: $value', ({ value }) => {
    expect(value)
      .not
      .toBe(tally)
  })
})
