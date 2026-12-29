describe('alpha', () => {
  test('beta', () => { // ❌ `@ort/jest/no-test-beside-describe`
    expect(true)
      .toBe(true)
  })

  describe('gamma', () => {
    test('delta', () => {
      expect(true)
        .toBe(true)
    })
  })
})
