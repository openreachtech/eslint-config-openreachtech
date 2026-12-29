/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require the keys of the outermost cases to be `label`, `override`, `input`, `tally`, `expected` or `~Cases`',
  },
  schema: [],
  messages: {
    unknownCaseKey: '{{key}} is not a key of cases: use label, override, input, tally, expected or ~Cases',
  },
}
