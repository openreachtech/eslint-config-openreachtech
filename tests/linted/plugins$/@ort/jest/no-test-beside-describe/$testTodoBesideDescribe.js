describe('alpha', () => {
  describe('beta', () => {
    test('gamma', () => {
      expect(true)
        .toBe(true)
    })
  })

  test.todo('delta') // ❌ `@ort/jest/no-test-beside-describe`
})
