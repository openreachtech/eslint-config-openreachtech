describe('Sample', () => {
  test('sample', () => {
    const consoleSpy = jest.spyOn(console, 'log') // ✅️ `jest/no-restricted-jest-methods`

    jest.restoreAllMocks() // ✅️ `jest/no-restricted-jest-methods`

    expect(consoleSpy)
      .not
      .toHaveBeenCalled()
  })
})
