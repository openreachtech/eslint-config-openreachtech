describe('alpha', () => {
  const cases = [
    { params: 'beta' }, // ❌ `@ort/jest/require-outer-cases-keys`
    { params: 'gamma' },
  ]

  test.each(cases)('params: $params', ({ params }) => {
    expect(params)
      .toBe(params)
  })
})
