const alpha = null
const beta = 'gamma'
const delta = alpha // ✅ exempted `@ort/jest/no-logic-in-describe`
  ?? beta

describe('epsilon', () => {
  test('zeta', () => {
    expect(delta)
      .toBe('gamma')
  })
})
