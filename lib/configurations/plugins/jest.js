import jestConfiguration from '@openreachtech/eslint-rules-default-jest'

export default {
  ...jestConfiguration,

  rules: {
    ...jestConfiguration.rules,

    'jest/consistent-test-it': [
      'error',
      {
        fn: 'test',
        withinDescribe: 'test', // 'it'
      },
    ],
    'jest/max-expects': [
      'off', // 'error'
      {
        max: 5,
      },
    ],
    'jest/max-nested-describe': [
      'error',
      {
        max: 8, // 5
      },
    ],
    'jest/no-hooks': [
      'off', // 'error'
      {
        allow: [
          'beforeAll',
          'beforeEach',
          'afterAll',
          'afterEach',
        ],
      },
    ],
    'jest/no-identical-title': [
      'off', // 'error'
    ],
    'jest/no-restricted-jest-methods': [
      'error',
      {
        useFakeTimers: 'Never use `jest.useFakeTimers()`',
        useRealTimers: 'Never use `jest.useRealTimers()`',
        setSystemTime: 'Never use `jest.setSystemTime()`',
      },
    ],
    'jest/prefer-expect-assertions': [
      'off', // 'error'
    ],
    'jest/prefer-lowercase-title': [
      'off', // 'error'
      {
        ignore: [],
        allowedPrefixes: [],
        ignoreTopLevelDescribe: true, // false
      },
    ],
    'jest/prefer-strict-equal': [
      'off', // 'error'
    ],
    'jest/require-hook': [
      'off', // 'error'
      {
        allowedFunctionCalls: [],
      },
    ],
    'jest/require-top-level-describe': [
      'off', // 'error'
    ],
    'jest/valid-title': [
      'error',
      {
        ignoreSpaces: false,
        ignoreTypeOfDescribeName: false,
        disallowedWords: [],
        mustMatch: {},
        mustNotMatch: [ // {}
          '\\.$',
          'Titles should not end with a full-stop (.)',
        ],
      },
    ],
  },
}
