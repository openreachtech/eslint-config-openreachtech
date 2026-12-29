describe('alpha', () => {
  test('beta', () => { // ✅ exempted `@ort/jest/require-padding-around-jest-blocks`
    expect(true)
      .toBe(true)
  })

  test('gamma', () => { // ✅ exempted `@ort/jest/require-padding-around-jest-blocks`
    expect(true)
      .toBe(true)
  })
})
