/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require the elements of a case array to be objects',
  },
  schema: [],
  messages: {
    nonObjectCase: 'An element of a case array must be an object',
  },
}
