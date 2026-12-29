const DESCRIBE_EACH_TABLE = [
  'TaggedTemplateExpression[tag.property.name="each"][tag.object.name="describe"]',
  'TaggedTemplateExpression[tag.property.name="each"][tag.object.object.name="describe"]',
].join(', ')

const TEST_EACH_TABLE = [
  'TaggedTemplateExpression[tag.property.name="each"][tag.object.name="test"]',
  'TaggedTemplateExpression[tag.property.name="each"][tag.object.object.name="test"]',
].join(', ')

/**
 * Each message selects the tagged template table of the `each()` the message names.
 * The forms of `describe.skip.each` and `test.only.each` are selected too.
 */

export default {
  taggedTemplateDescribeEach: DESCRIBE_EACH_TABLE,
  taggedTemplateTestEach: TEST_EACH_TABLE,
}
