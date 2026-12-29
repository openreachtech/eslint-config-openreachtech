/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require `test.each()` in `describe.each()`',
  },
  schema: [],
  messages: {
    requireTestEach: '`describe.each()` must contain `test.each()`',
  },
}
