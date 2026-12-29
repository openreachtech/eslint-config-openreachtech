describe('alpha', () => {
  test('beta', () => {
    const received = [1, 2]

    expect.each(received) // ✅ exempted `@ort/jest/require-cases-name`
      .toBeTruthy()
  })
})
