describe('alpha', () => {
  describe('beta', () => {
    test('gamma', () => {
      expect(true)
        .toBe(true)
    })
  })

  test('delta', () => { // ❌ `@ort/jest/no-test-beside-describe`
    expect(true)
      .toBe(true)
  })
})
