/**
 * `requireTestEach` selects the `describe.each()`
 * that contains no `test.each()` at any depth.
 */

export default {
  requireTestEach: [
    'CallExpression[callee.callee.object.name="describe"][callee.callee.property.name="each"]',
    ':not(:has(CallExpression[callee.callee.object.name="test"][callee.callee.property.name="each"]))',
  ].join(''),
}
