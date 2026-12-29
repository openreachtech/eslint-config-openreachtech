/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require the inner cases to hold the key their name says and no key of the outermost cases',
  },
  schema: [],
  messages: {
    missingPrefixKey: 'An element of {{name}} must have the key {{key}}',
    shadowedCaseKey: '{{key}} of {{name}} is already used by cases',
  },
}
