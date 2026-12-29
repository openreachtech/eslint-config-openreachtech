/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require padding before and after a `describe()`, a `test()` and a hook',
  },
  schema: [],
  messages: {
    missingPadding: '{{name}}() requires padding {{position}} it',
  },
}
