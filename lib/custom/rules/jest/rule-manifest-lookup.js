import noTestBesideDescribe from './no-test-beside-describe/index.js'
import requireMemberDescribe from './require-member-describe/index.js'
import requireOneMemberPerClassDescribe from './require-one-member-per-class-describe/index.js'
import requireTestEachInDescribeEach from './require-test-each-in-describe-each/index.js'
import requireTopLevelDescribe from './require-top-level-describe/index.js'

export default {
  'no-test-beside-describe': noTestBesideDescribe,
  'require-member-describe': requireMemberDescribe,
  'require-one-member-per-class-describe': requireOneMemberPerClassDescribe,
  'require-test-each-in-describe-each': requireTestEachInDescribeEach,
  'require-top-level-describe': requireTopLevelDescribe,
}
