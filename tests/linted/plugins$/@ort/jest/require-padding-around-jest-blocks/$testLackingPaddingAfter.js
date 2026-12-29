describe('alpha', () => {
  test('beta', () => { // ❌ `@ort/jest/require-padding-around-jest-blocks`
    expect(true)
      .toBe(true)
  })
  const gamma = 1

  test('delta', () => {
    expect(gamma)
      .toBe(1)
  })
})
