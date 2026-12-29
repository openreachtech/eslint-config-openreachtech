// ❌ `@ort/jest/no-tagged-template-each` of the next statement
describe.each `
  input
  ${'alpha'}
  ${'beta'}
`('input: $input', ({ input }) => {
  test('gamma', () => {
    expect(input)
      .toBe(input)
  })
})
