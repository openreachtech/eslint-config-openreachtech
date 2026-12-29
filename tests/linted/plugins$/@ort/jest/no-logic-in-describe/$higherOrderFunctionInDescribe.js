describe('alpha', () => {
  const betas = [1, 2]
  const gammas = betas.map(it => it * 2) // ❌ `@ort/jest/no-logic-in-describe`

  test('delta', () => {
    expect(gammas)
      .toStrictEqual([2, 4])
  })
})
