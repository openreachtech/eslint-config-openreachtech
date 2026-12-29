describe('alpha', () => {
  beforeEach(() => { // ✅ exempted `@ort/jest/no-test-beside-describe`
    jest.restoreAllMocks()
  })

  describe('beta', () => {
    test('gamma', () => {
      expect(true)
        .toBe(true)
    })
  })
})
