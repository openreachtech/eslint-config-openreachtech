import {
  Linter,
} from 'eslint'

import DescribeNodeInspector from '../../../../../../lib/custom/rules/jest/inspectors/DescribeNodeInspector.js'

import StubRuleContext from '../../../../../stubs/StubRuleContext.js'

describe('DescribeNodeInspector', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#sourceCode', () => {
        const alphaStubContext = StubRuleContext.create({
          sourceCode: { name: 'alpha' },
        })
        const betaStubContext = StubRuleContext.create({
          sourceCode: { name: 'beta' },
        })

        const cases = [
          {
            input: { sourceCode: alphaStubContext.sourceCode },
            expected: alphaStubContext.sourceCode,
          },
          {
            input: { sourceCode: betaStubContext.sourceCode },
            expected: betaStubContext.sourceCode,
          },
        ]

        test.each(cases)('sourceCode: $input.sourceCode.name', ({ input, expected }) => {
          const received = new DescribeNodeInspector(input)

          expect(received)
            .toHaveProperty('sourceCode', expected) // same reference
        })
      })
    })
  })
})

describe('DescribeNodeInspector', () => {
  describe('.create()', () => {
    const alphaStubContext = StubRuleContext.create({
      sourceCode: { name: 'alpha' },
    })
    const betaStubContext = StubRuleContext.create({
      sourceCode: { name: 'beta' },
    })

    describe('should be an instance of own class', () => {
      const AlphaInspector = class extends DescribeNodeInspector {}
      const BetaInspector = class extends DescribeNodeInspector {}

      const cases = [
        { tally: { InspectorCtor: DescribeNodeInspector } },
        { tally: { InspectorCtor: AlphaInspector } },
        { tally: { InspectorCtor: BetaInspector } },
      ]

      describe.each(cases)('InspectorCtor: $tally.InspectorCtor.name', ({ tally }) => {
        const envelopeCases = [
          { envelope: { sourceCode: alphaStubContext.sourceCode } },
          { envelope: { sourceCode: betaStubContext.sourceCode } },
        ]

        test.each(envelopeCases)('sourceCode: $envelope.sourceCode.name', ({ envelope }) => {
          const received = tally.InspectorCtor.create(envelope)

          expect(received)
            .toBeInstanceOf(tally.InspectorCtor)
        })
      })
    })

    describe('should call constructor', () => {
      const cases = [
        { tally: { sourceCode: alphaStubContext.sourceCode } },
        { tally: { sourceCode: betaStubContext.sourceCode } },
      ]

      test.each(cases)('sourceCode: $tally.sourceCode.name', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(DescribeNodeInspector)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('DescribeNodeInspector', () => {
  describe('#extractNameText()', () => {
    describe('should be the source text of the name argument', () => {
      const cases = [
        {
          input: { text: 'describe(\'Alpha\', () => {})' },
          expected: '\'Alpha\'',
        },
        {
          input: { text: 'describe(`Beta`, () => {})' },
          expected: '`Beta`',
        },
        {
          input: { text: 'describe(GammaClass, () => {})' },
          expected: 'GammaClass',
        },
      ]

      test.each(cases)('text: $input.text', ({ input, expected }) => {
        const linter = new Linter()

        linter.verify(input.text, {
          languageOptions: {
            ecmaVersion: 2024,
            sourceType: 'module',
          },
        })

        const sourceCode = /** @type {import('eslint').SourceCode} */ (linter.getSourceCode())
        const [
          statement,
        ] = /** @type {Array<import('estree').ExpressionStatement>} */ (sourceCode.ast.body)
        const describeNode = /** @type {import('estree').CallExpression} */ (statement.expression)

        const inspector = DescribeNodeInspector.create({
          sourceCode,
        })

        const received = inspector.extractNameText({
          describeNode,
        })

        expect(received)
          .toBe(expected)
      })
    })

    describe('should be nothing', () => {
      describe('when the call has no name argument', () => {
        const cases = [
          { input: { text: 'describe()' } },
          { input: { text: 'describe.skip()' } },
        ]

        test.each(cases)('text: $input.text', ({ input }) => {
          const linter = new Linter()

          linter.verify(input.text, {
            languageOptions: {
              ecmaVersion: 2024,
              sourceType: 'module',
            },
          })

          const sourceCode = /** @type {import('eslint').SourceCode} */ (linter.getSourceCode())
          const [
            statement,
          ] = /** @type {Array<import('estree').ExpressionStatement>} */ (sourceCode.ast.body)
          const describeNode = /** @type {import('estree').CallExpression} */ (statement.expression)

          const inspector = DescribeNodeInspector.create({
            sourceCode,
          })

          const received = inspector.extractNameText({
            describeNode,
          })

          expect(received)
            .toBe('nothing')
        })
      })
    })
  })
})

describe('DescribeNodeInspector', () => {
  describe('#extractNameValue()', () => {
    describe('should be the value of the name argument', () => {
      describe('when the name is a string literal', () => {
        const cases = [
          {
            input: { text: 'describe(\'Alpha\', () => {})' },
            expected: 'Alpha',
          },
          {
            input: { text: 'describe("Beta", () => {})' },
            expected: 'Beta',
          },
        ]

        test.each(cases)('text: $input.text', ({ input, expected }) => {
          const linter = new Linter()

          linter.verify(input.text, {
            languageOptions: {
              ecmaVersion: 2024,
              sourceType: 'module',
            },
          })

          const sourceCode = /** @type {import('eslint').SourceCode} */ (linter.getSourceCode())
          const [
            statement,
          ] = /** @type {Array<import('estree').ExpressionStatement>} */ (sourceCode.ast.body)
          const describeNode = /** @type {import('estree').CallExpression} */ (statement.expression)

          const inspector = DescribeNodeInspector.create({
            sourceCode,
          })

          const received = inspector.extractNameValue({
            describeNode,
          })

          expect(received)
            .toBe(expected)
        })
      })
    })

    describe('should be null', () => {
      describe('when the name is not a string literal', () => {
        const cases = [
          { input: { text: 'describe(`Alpha`, () => {})' } },
          { input: { text: 'describe(BetaClass, () => {})' } },
          { input: { text: 'describe(100, () => {})' } },
          { input: { text: 'describe()' } },
        ]

        test.each(cases)('text: $input.text', ({ input }) => {
          const linter = new Linter()

          linter.verify(input.text, {
            languageOptions: {
              ecmaVersion: 2024,
              sourceType: 'module',
            },
          })

          const sourceCode = /** @type {import('eslint').SourceCode} */ (linter.getSourceCode())
          const [
            statement,
          ] = /** @type {Array<import('estree').ExpressionStatement>} */ (sourceCode.ast.body)
          const describeNode = /** @type {import('estree').CallExpression} */ (statement.expression)

          const inspector = DescribeNodeInspector.create({
            sourceCode,
          })

          const received = inspector.extractNameValue({
            describeNode,
          })

          expect(received)
            .toBeNull()
        })
      })
    })
  })
})
