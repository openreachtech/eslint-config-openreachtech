describe('Sample', () => { // ✅ { ignoreTopLevelDescribe: true } of `jest/prefer-lowercase-title`
  describe('#method()', () => {
    const cases = [
      {
        input: {
          UserId: 10001,
        },
        expected: {
          username: 'user10001',
        },
      },
      {
        input: {
          UserId: 10002,
        },
        expected: {
          username: 'user10002',
        },
      },
    ]

    test.each(cases)('UserId: $input.UserId', ({ input, expected }) => { // ✅ `jest/prefer-lowercase-title`
      const actual = {
        username: `user${input.UserId}`,
      }

      expect(actual)
        .toEqual(actual)
    })
  })
})
