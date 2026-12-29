const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => {
  const betaCases = [
    { tally: 'gamma' }, // ❌ `@ort/jest/require-inner-cases-keys`
  ]

  test.each(betaCases)('tally: $tally', ({ tally }) => {
    expect(tally)
      .not
      .toBe(input)
  })
})
