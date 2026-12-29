const DESCRIBE_EACH = [
  'CallExpression[callee.property.name="each"][callee.object.name="describe"]',
  'CallExpression[callee.property.name="each"][callee.object.object.name="describe"]',
].join(', ')

const TEST_EACH = [
  'CallExpression[callee.property.name="each"][callee.object.name="test"]',
  'CallExpression[callee.property.name="each"][callee.object.object.name="test"]',
].join(', ')

const EACH_INVOCATION = [
  'CallExpression[callee.callee.property.name="each"]',
  'CallExpression[callee.tag.property.name="each"]',
].join(', ')

const INNER_SCOPE = `:matches(${EACH_INVOCATION}) > :function`

/**
 * Each message selects the `each()` call of `describe` or `test` whose argument is not named as the message says.
 * An `each()` in the function of another `each()` is an inner one, and the others are outermost.
 * The forms of `describe.skip.each()` and `test.only.each()` are selected too.
 *
 * NOTE: ⚠️ An array literal has no name, so it is reported as an array not named so.
 */

export default {
  innerDescribeCasesName: `${INNER_SCOPE} :matches(${DESCRIBE_EACH}):not([arguments.0.name=/Cases$/])`,
  innerTestCasesName: `${INNER_SCOPE} :matches(${TEST_EACH}):not([arguments.0.name=/Cases$/])`,
  outerDescribeCasesName: `:matches(${DESCRIBE_EACH}):not(${INNER_SCOPE} CallExpression)[arguments.0.name!="cases"]`,
  outerTestCasesName: `:matches(${TEST_EACH}):not(${INNER_SCOPE} CallExpression)[arguments.0.name!="cases"]`,
}
