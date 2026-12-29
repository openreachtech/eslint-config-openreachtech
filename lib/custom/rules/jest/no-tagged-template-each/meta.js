/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Prohibit a tagged template table of `describe.each()` and `test.each()`',
  },
  schema: [],
  messages: {
    taggedTemplateDescribeEach: 'describe.each() must take an array, not a tagged template',
    taggedTemplateTestEach: 'test.each() must take an array, not a tagged template',
  },
}
