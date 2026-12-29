describe('alpha', () => {
  test('beta', () => {
    expect(true)
      .toBe(true)
  })
})

test('gamma', () => { // ❌ `@ort/jest/no-test-beside-describe`
  expect(true)
    .toBe(true)
})
