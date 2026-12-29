const cases = [
  {
    label: 'alpha', // ✅ exempted `@ort/jest/require-outer-cases-keys`
    override: 'beta',
    input: 'gamma',
    tally: 'delta',
    expected: 'epsilon',
    betaCases: [
      { beta: 'zeta' },
    ],
  },
]

describe.each(cases)('label: $label', ({ label, betaCases }) => {
  test.each(betaCases)('beta: $beta', ({ beta }) => { // ✅ exempted `@ort/jest/require-outer-cases-keys`
    expect(beta)
      .not
      .toBe(label)
  })
})
