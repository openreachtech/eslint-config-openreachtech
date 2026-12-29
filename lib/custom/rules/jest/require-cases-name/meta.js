/** @type {ESLintType.RuleMeta} */
export default {
  type: 'problem',
  docs: {
    description: 'Require the array of the outermost `each()` to be named `cases` and of an inner one `~Cases`',
  },
  schema: [],
  messages: {
    innerDescribeCasesName: 'The array of an inner describe.each() must be named with the suffix Cases',
    innerTestCasesName: 'The array of an inner test.each() must be named with the suffix Cases',
    outerDescribeCasesName: 'The array of the outermost describe.each() must be named cases',
    outerTestCasesName: 'The array of the outermost test.each() must be named cases',
  },
}
