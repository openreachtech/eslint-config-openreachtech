import noLogicInDescribe from './no-logic-in-describe/index.js'
import noTaggedTemplateEach from './no-tagged-template-each/index.js'
import noTestBesideDescribe from './no-test-beside-describe/index.js'
import requireCasesName from './require-cases-name/index.js'
import requireInnerCasesKeys from './require-inner-cases-keys/index.js'
import requireMemberDescribe from './require-member-describe/index.js'
import requireObjectCases from './require-object-cases/index.js'
import requireOneMemberPerClassDescribe from './require-one-member-per-class-describe/index.js'
import requireOuterCasesKeys from './require-outer-cases-keys/index.js'
import requirePaddingAroundJestBlocks from './require-padding-around-jest-blocks/index.js'
import requireTestEachInDescribeEach from './require-test-each-in-describe-each/index.js'
import requireTopLevelDescribe from './require-top-level-describe/index.js'

export default {
  'no-logic-in-describe': noLogicInDescribe,
  'no-tagged-template-each': noTaggedTemplateEach,
  'no-test-beside-describe': noTestBesideDescribe,
  'require-cases-name': requireCasesName,
  'require-inner-cases-keys': requireInnerCasesKeys,
  'require-member-describe': requireMemberDescribe,
  'require-object-cases': requireObjectCases,
  'require-one-member-per-class-describe': requireOneMemberPerClassDescribe,
  'require-outer-cases-keys': requireOuterCasesKeys,
  'require-padding-around-jest-blocks': requirePaddingAroundJestBlocks,
  'require-test-each-in-describe-each': requireTestEachInDescribeEach,
  'require-top-level-describe': requireTopLevelDescribe,
}
