describe('Sample', () => {
  test('never use "jest.useRealTimers()"', () => {
    jest.useRealTimers() // ❌ `jest/no-restricted-jest-methods`

    expect({})
      .toEqual({})
  })
})
