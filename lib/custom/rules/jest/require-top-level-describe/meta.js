/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require the top-level `describe()` of a class test to be named with the class name',
  },
  schema: [],
  messages: {
    misnamedDescribe: 'Top-level describe() name {{name}} does not match the class name',
  },
}
