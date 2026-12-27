/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require the 2nd-level `describe()` of a class test to be named with a member notation',
  },
  schema: [],
  messages: {
    misnamedMemberDescribe: '2nd-level describe() name {{name}} is not a member notation',
  },
}
