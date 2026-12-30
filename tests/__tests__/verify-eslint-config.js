import {
  ESLintInspector,
} from '@openreachtech/eslint-inspector'

const messageHash = {
  'no-restricted-syntax': {
    noAwaitInIfCondition: 'Do not use await in if condition',
    noDoWhile: 'Never use do-while',
    noFor: 'Never use for',
    noForEachContainsAssignment: 'Do not use assignment inside Array#forEach\\(\\)',
    noForIn: 'Never use for-in',
    noForOf: 'Never use for-of',
    noIfInHigherOrderFunc: 'Never use if in higher-order function',
    noLet: 'Never use let',
    noNestedIf: 'Never use nested-if including else-if',
    noConstructorWithCallingFunction: 'Do not call methods or functions in constructor',
    noConstructorWithIfStatements: 'Do not use `if` statements in constructor',
    noConstructorWithTernaryOperator: 'Do not use ternary operator in constructor',
    noExpectAnyWithObject: 'Do not use expect.any\\(Object\\)',
    noIdentifierWithArraySuffix: 'Not allowed to use "Array" as suffix of identifier. Use a plural noun at the end of the name of a variable that holds an array',
    noIdentifierWithDataSuffix: 'Not allowed to use "Data" as suffix of identifier. The word adds no new information',
    noIdentifierWithInfoSuffix: 'Not allowed to use "Info" as suffix of identifier. The word adds no new information',
    noIdentifierWithItemSuffix: 'Not allowed to use "Item" as suffix of identifier. The word adds no new information',
    noIdentifierWithItemsSuffix: 'Not allowed to use "Items" as suffix of identifier',
    noIdentifierWithListSuffix: 'Not allowed to use "List" as suffix of identifier. Use a plural noun at the end of the name of a variable that holds an array',
    noIdentifierWithManagerSuffix: 'Not allowed to use "Manager" as suffix of identifier',
    noIdentifierWithUtilSuffix: 'Not allowed to use "Util" as suffix of identifier',
    noIdentifierWithUtilsSuffix: 'Not allowed to use "Utils" as suffix of identifier',
    noShortCircuitEvaluation: 'Use `\\?\\?` instead of short-circuit evaluation with `\\|\\|` operator',
    noConstructorPassedToHigherOrderFunc: 'Do not pass constructors \\(e\\.g\\., Boolean, Number, String\\) to higher-order functions',
    noStaticClass: 'Do not declare static class',
    noSwitch: 'Never use switch',
    noTernaryInForEach: 'Never use ternary operator inside `Array#forEach\\(\\)`',
    noWhile: 'Never use while',
  },
  'no-restricted-properties': {
    ArrayReverse: "'reverse' is restricted from being used. Use `Array#toReversed\\(\\)` instead of `Array#reverse\\(\\)`",
    ArraySort: "'sort' is restricted from being used. Use `Array#toSorted\\(\\)` instead of `Array#sort\\(\\)`",
    expectAnything: "'expect.anything' is restricted from being used. Never use `expect.anything\\(\\)`", // \\(\\) meaning: this message will be passed new RegExp() as is in Analyzer.
    ObjectAssign: "'Object.assign' is restricted from being used. Never use `Object.assign\\(\\)`",
    ObjectFreeze: "'Object.freeze' is restricted from being used. Never use `Object.freeze\\(\\)`",
    MathRandom: "'Math.random' is restricted from being used. Never use `Math.random\\(\\)`",
  },
  'jest/no-restricted-jest-methods': {
    useFakeTimers: 'Never use `jest.useFakeTimers\\(\\)`',
    useRealTimers: 'Never use `jest.useRealTimers\\(\\)`',
    setSystemTime: 'Never use `jest.setSystemTime\\(\\)`',
  },
  '@ort/coding/no-await-as-logical-operand': {
    awaitAsAndOperand: 'Do not use `await` as operand of `&&`',
    awaitAsNullishOperand: 'Do not use `await` as operand of `\\?\\?`',
    awaitAsOrOperand: 'Do not use `await` as operand of `\\|\\|`',
  },
  '@ort/coding/no-branch-in-getter': {
    branchByConditionalExpression: 'Do not use ternary operator in getter',
    branchByIfStatement: 'Do not use `if` statements in getter',
    branchBySwitchStatement: 'Do not use `switch` statements in getter',
  },
  '@ort/jest/require-top-level-describe': {
    ClassName: "Top-level describe\\(\\) name 'OtherClass' does not match the class name",
  },
  '@ort/jest/require-member-describe': {
    MarkOnlyName: "2nd-level describe\\(\\) name '#' is not a member notation",
    ReceiveredGetterName: "2nd-level describe\\(\\) name 'Account#get:getterName' is not a member notation",
    ReceiveredMethodName: "2nd-level describe\\(\\) name 'Account#methodName\\(\\)' is not a member notation",
    ReceiveredPropertyName: "2nd-level describe\\(\\) name 'Account#propertyName' is not a member notation",
    ReceiveredSetterName: "2nd-level describe\\(\\) name 'Account#set:setterName' is not a member notation",
    UnclosedParentheses: "2nd-level describe\\(\\) name '#methodName\\(' is not a member notation",
    UnmarkedGetterName: "2nd-level describe\\(\\) name 'get:getterName' is not a member notation",
    UnmarkedMethodName: "2nd-level describe\\(\\) name 'methodName\\(\\)' is not a member notation",
    UnmarkedPropertyName: "2nd-level describe\\(\\) name 'propertyName' is not a member notation",
    UnmarkedSetterName: "2nd-level describe\\(\\) name 'set:setterName' is not a member notation",
    UnopenedParentheses: "2nd-level describe\\(\\) name '#methodName\\)' is not a member notation",
  },
  '@ort/jest/require-one-member-per-class-describe': {
    NoMemberDescribe: 'Class describe\\(\\) has no member describe\\(\\)',
    TwoMemberDescribes: 'Split the class describe\\(\\) per member',
  },
  '@ort/jest/no-test-beside-describe': {
    testBeforeDescribe: 'A test\\(\\) beside a describe\\(\\) must be wrapped in a describe\\(\\) that names its condition',
    testBesideDescribe: 'A test\\(\\) beside a describe\\(\\) must be wrapped in a describe\\(\\) that names its condition',
    testBesideDescribeAtTopLevel: 'A test\\(\\) beside a describe\\(\\) must be wrapped in a describe\\(\\) that names its condition',
    testEachBesideDescribeEach: 'A test\\(\\) beside a describe\\(\\) must be wrapped in a describe\\(\\) that names its condition',
    testTodoBesideDescribe: 'A test\\(\\) beside a describe\\(\\) must be wrapped in a describe\\(\\) that names its condition',
  },
  '@ort/jest/require-padding-around-jest-blocks': {
    describeLackingPaddingAfter: 'describe\\(\\) requires padding after it',
    describeLackingPaddingBefore: 'describe\\(\\) requires padding before it',
    describeLackingPaddingBeforeAtTopLevel: 'describe\\(\\) requires padding before it',
    hookLackingPaddingAfter: 'beforeEach\\(\\) requires padding after it',
    hookLackingPaddingBefore: 'beforeEach\\(\\) requires padding before it',
    testLackingPaddingAfter: 'test\\(\\) requires padding after it',
    testLackingPaddingBefore: 'test\\(\\) requires padding before it',
  },
  '@ort/jest/no-logic-in-describe': {
    higherOrderFunctionInDescribe: 'Do not use higher-order functions in `describe\\(\\)`: iterate with `expect.each\\(\\)`',
    ifStatementInDescribe: 'Do not use `if` statements in `describe\\(\\)`',
    ifStatementInDescribeEach: 'Do not use `if` statements in `describe\\(\\)`',
    logicalAndInDescribe: 'Do not use `&&` in `describe\\(\\)`',
    logicalOrInDescribe: 'Do not use `\\|\\|` in `describe\\(\\)`',
    nullishCoalescingInDescribe: 'Do not use `\\?\\?` in `describe\\(\\)`',
    ternaryOperatorInDescribe: 'Do not use ternary operator in `describe\\(\\)`',
  },
  '@ort/jest/require-cases-name': {
    innerDescribeCasesName: 'The array of an inner describe.each\\(\\) must be named with the suffix Cases',
    innerTestCasesName: 'The array of an inner test.each\\(\\) must be named with the suffix Cases',
    outerDescribeCasesName: 'The array of the outermost describe.each\\(\\) must be named cases',
    outerTestCasesName: 'The array of the outermost test.each\\(\\) must be named cases',
    outerTestCasesNameOfArrayLiteral: 'The array of the outermost test.each\\(\\) must be named cases',
  },
  '@ort/jest/no-tagged-template-each': {
    taggedTemplateDescribeEach: 'describe.each\\(\\) must take an array, not a tagged template',
    taggedTemplateTestEach: 'test.each\\(\\) must take an array, not a tagged template',
  },
  '@ort/jest/require-object-cases': {
    nonObjectCase: 'An element of a case array must be an object',
    nonObjectCaseOfInner: 'An element of a case array must be an object',
    nonObjectCaseOfOuterElement: 'An element of a case array must be an object',
  },
  '@ort/jest/require-outer-cases-keys': {
    unknownCaseKey: 'params is not a key of cases: use label, override, input, tally, expected or ~Cases',
    unknownCaseKeyOfDescribeEach: 'actual is not a key of cases: use label, override, input, tally, expected or ~Cases',
  },
  '@ort/jest/require-inner-cases-keys': {
    missingPrefixKey: 'An element of betaCases must have the key beta',
    missingPrefixKeyOfOuterElement: 'An element of valueCases must have the key value',
    shadowedCaseKey: 'input of valueCases is already used by cases',
    shadowedCaseKeyOfOuterElement: 'tally of valueCases is already used by cases',
  },
}

describe('verify ESLint config', () => {
  test('should work as expected', async () => {
    const inspector = await ESLintInspector.createAsyncWithFilePaths({
      messageHash,
      filePaths: [
        'tests/linted/',
      ],
    })

    const unexpectedLog = await inspector.getUnexpectedLog()

    expect(unexpectedLog)
      .toBeNull()
  }, 10000) // 10 seconds timeout
})
