describe('Sample', () => {
  test('never use "jest.useFakeTimers()"', () => {
    jest.useFakeTimers() // ❌ `jest/no-restricted-jest-methods`

    expect({})
      .toEqual({})
  })
})
