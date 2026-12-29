describe('alpha', () => {
  beforeEach(() => { // ❌ `@ort/jest/require-padding-around-jest-blocks`
    jest.restoreAllMocks()
  })
  const beta = 1

  test('gamma', () => {
    expect(beta)
      .toBe(1)
  })
})
