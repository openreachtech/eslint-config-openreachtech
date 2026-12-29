/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require the top-level `describe()` of a class test to hold one member `describe()`',
  },
  schema: [],
  messages: {
    missingMemberDescribe: 'Class describe() has no member describe()',
    multipleMemberDescribes: 'Split the class describe() per member',
  },
}
