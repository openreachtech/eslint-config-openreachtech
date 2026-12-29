const DESCRIBE_STATEMENT = [
  'ExpressionStatement[expression.callee.name="describe"]',
  'ExpressionStatement[expression.callee.object.name="describe"]',
  'ExpressionStatement[expression.callee.callee.object.name="describe"]',
  'ExpressionStatement[expression.callee.callee.object.object.name="describe"]',
].join(', ')

const TEST_STATEMENT = [
  'ExpressionStatement[expression.callee.name="test"]',
  'ExpressionStatement[expression.callee.object.name="test"]',
  'ExpressionStatement[expression.callee.callee.object.name="test"]',
  'ExpressionStatement[expression.callee.callee.object.object.name="test"]',
].join(', ')

/**
 * `testBesideDescribe` selects the statement of a `test()` in the body that holds a `describe()` too.
 * The forms of the callee are `describe()`, `describe.skip()`, `describe.each()()` and `describe.skip.each()()`,
 * and the same four forms of `test`.
 *
 * NOTE: ⚠️ `:has()` of ESLint takes no child combinator, so a `describe()` at any depth of the body counts.
 */

export default {
  testBesideDescribe: [
    ':matches(Program, BlockStatement)',
    `:has(:matches(${DESCRIBE_STATEMENT}))`,
    ' > ',
    `:matches(${TEST_STATEMENT})`,
  ].join(''),
}
