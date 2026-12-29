describe('alpha', () => {
  // ❌ `@ort/jest/no-tagged-template-each` of the next statement
  test.each `
    input
    ${'beta'}
    ${'gamma'}
  `('input: $input', ({ input }) => {
    expect(input)
      .toBe(input)
  })
})
