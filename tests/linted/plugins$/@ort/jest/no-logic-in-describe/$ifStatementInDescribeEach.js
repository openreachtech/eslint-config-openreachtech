/* eslint-disable @ort/jest/require-cases-name */

const cases = [
  { input: 'alpha' },
  { input: 'beta' },
]

describe.each(cases)('input: $input', ({ input }) => {
  if (input) { // ❌ `@ort/jest/no-logic-in-describe`
    test.each(cases)('value: $input', () => {
      expect(true)
        .toBe(true)
    })
  }
})
