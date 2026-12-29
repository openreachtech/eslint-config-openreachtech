/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Prohibit a `test()` beside a `describe()`',
  },
  schema: [],
  messages: {
    testBesideDescribe: 'A test() beside a describe() must be wrapped in a describe() that names its condition',
  },
}
