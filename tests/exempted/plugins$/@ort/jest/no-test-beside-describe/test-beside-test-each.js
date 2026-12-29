describe('alpha', () => {
  const cases = [
    { input: 'beta' },
    { input: 'gamma' },
  ]

  test('delta', () => { // ✅ exempted `@ort/jest/no-test-beside-describe`
    expect(true)
      .toBe(true)
  })

  test.each(cases)('input: $input', () => { // ✅ exempted `@ort/jest/no-test-beside-describe`
    expect(true)
      .toBe(true)
  })
})
