const alpha = 'beta'
describe('gamma', () => { // ❌ `@ort/jest/require-padding-around-jest-blocks`
  test('delta', () => {
    expect(alpha)
      .toBe('beta')
  })
})
