/* eslint-disable @ort/jest/require-cases-name */
/* eslint-disable @ort/jest/require-inner-cases-keys */

describe('alpha', () => {
  const cases = [
    { input: 'beta' },
    { input: 'gamma' },
  ]

  describe.each(cases)('input: $input', () => {
    test.each(cases)('value: $input', () => {
      expect(true)
        .toBe(true)
    })
  })

  test.each(cases)('input: $input', () => { // ❌ `@ort/jest/no-test-beside-describe`
    expect(true)
      .toBe(true)
  })
})
