describe('alpha', () => {
  const beta = 1
  beforeEach(() => { // ❌ `@ort/jest/require-padding-around-jest-blocks`
    jest.restoreAllMocks()
  })

  test('gamma', () => {
    expect(beta)
      .toBe(1)
  })
})
