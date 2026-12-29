describe('Sample', () => {
  test('never use "jest.setSystemTime()"', () => {
    jest.setSystemTime(0) // ❌ `jest/no-restricted-jest-methods`

    expect({})
      .toEqual({})
  })
})
