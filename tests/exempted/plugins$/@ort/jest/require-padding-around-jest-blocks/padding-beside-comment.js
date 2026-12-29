describe('alpha', () => {
  const beta = 1
  // A comment between a statement and a test() with padding after the comment

  test('gamma', () => { // ✅ exempted `@ort/jest/require-padding-around-jest-blocks`
    expect(beta)
      .toBe(1)
  })

  // A comment between a test() and a test() with padding before the comment
  test('delta', () => { // ✅ exempted `@ort/jest/require-padding-around-jest-blocks`
    expect(beta)
      .toBe(1)
  })
})
