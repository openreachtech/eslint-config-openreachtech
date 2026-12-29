describe('alpha', () => {
  const cases = [
    { input: 'beta' },
    { input: 'gamma' },
  ]
  test.each(cases)('input: $input', () => { // ❌ `@ort/jest/require-padding-around-jest-blocks`
    expect(true)
      .toBe(true)
  })
})
