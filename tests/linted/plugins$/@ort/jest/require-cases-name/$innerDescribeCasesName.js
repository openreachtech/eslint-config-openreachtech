const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => {
  const rows = [
    { value: 'gamma' },
    { value: 'delta' },
  ]

  describe.each(rows)('value: $value', ({ value }) => { // ❌ `@ort/jest/require-cases-name`
    const leafCases = [
      { leaf: 'epsilon' },
      { leaf: 'zeta' },
    ]

    test.each(leafCases)('leaf: $leaf', ({ leaf }) => {
      expect([input, value, leaf])
        .toHaveLength(3)
    })
  })
})
