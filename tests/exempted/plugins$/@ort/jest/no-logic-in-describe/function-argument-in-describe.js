describe('alpha', () => {
  test('beta', () => {
    expect(() => { // ✅ exempted `@ort/jest/no-logic-in-describe`
      throw new Error('gamma')
    })
      .toThrow('gamma')
  })
})
