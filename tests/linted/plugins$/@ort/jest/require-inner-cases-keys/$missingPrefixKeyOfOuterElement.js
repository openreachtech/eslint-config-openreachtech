const cases = [
  {
    input: 'alpha',
    valueCases: [
      { tally: 'beta' }, // ❌ `@ort/jest/require-inner-cases-keys`
    ],
  },
]

describe.each(cases)('input: $input', ({ input, valueCases }) => {
  test.each(valueCases)('tally: $tally', ({ tally }) => {
    expect(tally)
      .not
      .toBe(input)
  })
})
