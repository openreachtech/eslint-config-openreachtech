import {
  Linter,
} from 'eslint'

import EachNodeInspector from '../../../../../../lib/custom/rules/jest/inspectors/EachNodeInspector.js'

import StubRuleContext from '../../../../../stubs/StubRuleContext.js'

describe('EachNodeInspector', () => {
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
          const received = new EachNodeInspector(input)

          expect(received)
            .toHaveProperty('sourceCode', expected) // same reference
        })
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('.create()', () => {
    const alphaStubContext = StubRuleContext.create({
      sourceCode: { name: 'alpha' },
    })
    const betaStubContext = StubRuleContext.create({
      sourceCode: { name: 'beta' },
    })

    describe('should be an instance of own class', () => {
      const AlphaInspector = class extends EachNodeInspector {}

      const cases = [
        { tally: { InspectorCtor: EachNodeInspector } },
        { tally: { InspectorCtor: AlphaInspector } },
      ]

      describe.each(cases)('InspectorCtor: $tally.InspectorCtor.name', ({ tally }) => {
        const sourceCodeCases = [
          { sourceCode: alphaStubContext.sourceCode },
          { sourceCode: betaStubContext.sourceCode },
        ]

        test.each(sourceCodeCases)('sourceCode: $sourceCode.name', ({ sourceCode }) => {
          const envelope = {
            sourceCode,
          }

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
        const SpyClass = constructorSpy.spyOn(EachNodeInspector)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractArrayName()', () => {
    describe('should be the name of the variable', () => {
      const cases = [
        {
          input: { text: 'const cases = []\ntest.each(cases)(\'a\', () => {})' },
          expected: 'cases',
        },
        {
          input: { text: 'const rows = []\ntest.each(rows)(\'a\', () => {})' },
          expected: 'rows',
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [, statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.extractArrayName({
          eachNode: statement.expression.callee,
        })

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractArrayName()', () => {
    describe('should be null', () => {
      const cases = [
        { input: { text: 'test.each([])(\'a\', () => {})' } },
        { input: { text: 'test.each(buildCases())(\'a\', () => {})' } },
        { input: { text: 'test.each()(\'a\', () => {})' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.extractArrayName({
          eachNode: statement.expression.callee,
        })

        expect(received)
          .toBeNull()
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractElementNodes()', () => {
    describe('should be the elements of the array', () => {
      const cases = [
        {
          input: { text: 'const cases = [1, 2]\ntest.each(cases)(\'a\', () => {})' },
          expected: [
            ['value', 1],
            ['value', 2],
          ],
        },
        {
          input: { text: 'const cases = [3, , 4]\ntest.each(cases)(\'a\', () => {})' },
          expected: [
            ['value', 3],
            ['value', 4],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [, statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.extractElementNodes({
          eachNode: statement.expression.callee,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractElementNodes()', () => {
    describe('should be the elements of an array literal', () => {
      const cases = [
        {
          input: { text: 'test.each([5, 6])(\'a\', () => {})' },
          expected: [
            ['value', 5],
            ['value', 6],
          ],
        },
        {
          input: { text: 'describe.each([7])(\'a\', () => {})' },
          expected: [
            ['value', 7],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.extractElementNodes({
          eachNode: statement.expression.callee,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractElementNodes()', () => {
    describe('should be the elements held by the outer case list', () => {
      const cases = [
        {
          input: { text: 'const cases = [{ betaCases: [8] }, { betaCases: [9] }]\ndescribe.each(cases)(\'a\', ({ betaCases }) => { test.each(betaCases)(\'b\', () => {}) })' },
          expected: [
            ['value', 8],
            ['value', 9],
          ],
        },
        {
          input: { text: 'const cases = [{ idCases: [10] }]\ndescribe.each(cases)(\'a\', ({ idCases }) => { test.each(idCases)(\'b\', () => {}) })' },
          expected: [
            ['value', 10],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [, statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [, functionNode] = statement.expression.arguments
        const [innerStatement] = functionNode.body.body

        const received = inspector.extractElementNodes({
          eachNode: innerStatement.expression.callee,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractElementNodes()', () => {
    describe('should be empty', () => {
      const cases = [
        { input: { text: 'test.each(buildCases())(\'a\', () => {})' } },
        { input: { text: 'test.each(cases)(\'a\', () => {})' } },
        { input: { text: 'test.each(Math)(\'a\', () => {})' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.extractElementNodes({
          eachNode: statement.expression.callee,
        })

        expect(received)
          .toHaveLength(0)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#deepExtractElementNodes()', () => {
    describe('should be the elements of the array', () => {
      const cases = [
        {
          input: { text: 'const cases = [1, 2]\ntest.each(cases)(\'a\', () => {})' },
          expected: [
            ['value', 1],
            ['value', 2],
          ],
        },
        {
          input: { text: 'const cases = [3, , 4]\ntest.each(cases)(\'a\', () => {})' },
          expected: [
            ['value', 3],
            ['value', 4],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [, statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.deepExtractElementNodes({
          eachNode: statement.expression.callee,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#deepExtractElementNodes()', () => {
    describe('should be the elements of an array literal', () => {
      const cases = [
        {
          input: { text: 'test.each([5, 6])(\'a\', () => {})' },
          expected: [
            ['value', 5],
            ['value', 6],
          ],
        },
        {
          input: { text: 'describe.each([7])(\'a\', () => {})' },
          expected: [
            ['value', 7],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.deepExtractElementNodes({
          eachNode: statement.expression.callee,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#deepExtractElementNodes()', () => {
    describe('should be the elements held by the outer case list', () => {
      const cases = [
        {
          input: { text: 'const cases = [{ betaCases: [8] }, { betaCases: [9] }]\ndescribe.each(cases)(\'a\', ({ betaCases }) => { test.each(betaCases)(\'b\', () => {}) })' },
          expected: [
            ['value', 8],
            ['value', 9],
          ],
        },
        {
          input: { text: 'const cases = [{ idCases: [10] }]\ndescribe.each(cases)(\'a\', ({ idCases }) => { test.each(idCases)(\'b\', () => {}) })' },
          expected: [
            ['value', 10],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [, statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [, functionNode] = statement.expression.arguments
        const [innerStatement] = functionNode.body.body

        const received = inspector.deepExtractElementNodes({
          eachNode: innerStatement.expression.callee,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#deepExtractElementNodes()', () => {
    describe('should be empty', () => {
      const cases = [
        { input: { text: 'test.each(buildCases())(\'a\', () => {})' } },
        { input: { text: 'test.each(cases)(\'a\', () => {})' } },
        { input: { text: 'test.each(Math)(\'a\', () => {})' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.deepExtractElementNodes({
          eachNode: statement.expression.callee,
        })

        expect(received)
          .toHaveLength(0)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractPresentElementNodes()', () => {
    describe('should be the elements without the holes', () => {
      const cases = [
        {
          input: { text: 'const a = [1, , 2]' },
          expected: [
            ['value', 1],
            ['value', 2],
          ],
        },
        {
          input: { text: 'const a = [3]' },
          expected: [
            ['value', 3],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [declarator] = statement.declarations

        const received = inspector.extractPresentElementNodes({
          arrayNode: declarator.init,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractPresentElementNodes()', () => {
    describe('should be empty', () => {
      const cases = [
        { input: { text: 'const a = {}' } },
        { input: { text: 'const a = 1' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [declarator] = statement.declarations

        const received = inspector.extractPresentElementNodes({
          arrayNode: declarator.init,
        })

        expect(received)
          .toHaveLength(0)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractVariable()', () => {
    describe('should be the variable referred to', () => {
      const cases = [
        {
          input: { text: 'const cases = []\nuse(cases)' },
          expected: 'cases',
        },
        {
          input: { text: 'const rows = []\nuse(rows)' },
          expected: 'rows',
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [, statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [identifierNode] = statement.expression.arguments

        const received = inspector.extractVariable({
          identifierNode,
        })

        expect(received)
          .toHaveProperty('name', expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractVariable()', () => {
    describe('should be null', () => {
      const cases = [
        { input: { text: 'use(missing)' } },
        { input: { text: 'use(undeclared)' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [identifierNode] = statement.expression.arguments

        const received = inspector.extractVariable({
          identifierNode,
        })

        expect(received)
          .toBeNull()
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractOwnerEachNode()', () => {
    describe('should be the each() call of the function', () => {
      const cases = [
        { input: { text: 'test.each(cases)(\'a\', () => {})' } },
        { input: { text: 'describe.each(cases)(\'b\', () => {})' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [, functionNode] = statement.expression.arguments

        const received = inspector.extractOwnerEachNode({
          functionNode,
        })

        expect(received)
          .toBe(statement.expression.callee) // same reference
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractOwnerEachNode()', () => {
    describe('should be null', () => {
      const cases = [
        { input: { text: 'test(\'a\', () => {})' } },
        { input: { text: 'run(\'b\', () => {})' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [, functionNode] = statement.expression.arguments

        const received = inspector.extractOwnerEachNode({
          functionNode,
        })

        expect(received)
          .toBeNull()
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractOutermostEachNode()', () => {
    describe('should be the outermost each() call', () => {
      const cases = [
        { input: { text: 'describe.each(cases)(\'a\', () => { test.each(betaCases)(\'b\', () => {}) })' } },
        { input: { text: 'describe.each(rows)(\'a\', () => { test.each(idCases)(\'b\', () => {}) })' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [, functionNode] = statement.expression.arguments
        const [innerStatement] = functionNode.body.body

        const received = inspector.extractOutermostEachNode({
          eachNode: innerStatement.expression.callee,
        })

        expect(received)
          .toBe(statement.expression.callee) // same reference
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractOutermostEachNode()', () => {
    describe('should be null', () => {
      const cases = [
        { input: { text: 'test.each(cases)(\'a\', () => {})' } },
        { input: { text: 'describe(\'b\', () => {})\ntest.each(cases)(\'c\', () => {})' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const statement = /** @type {Array<*>} */ (sourceCode.ast.body)
          .at(-1)

        const received = inspector.extractOutermostEachNode({
          eachNode: statement.expression.callee,
        })

        expect(received)
          .toBeNull()
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#isEachInvocation()', () => {
    describe('should be truthy', () => {
      const cases = [
        { input: { text: 'test.each(cases)(\'a\', () => {})' } },
        { input: { text: 'describe.skip.each(cases)(\'b\', () => {})' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.isEachInvocation({
          node: statement.expression,
        })

        expect(received)
          .toBeTruthy()
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#isEachInvocation()', () => {
    describe('should be falsy', () => {
      const cases = [
        { input: { text: 'test(\'a\', () => {})' } },
        { input: { text: 'run(cases)(\'b\')' } },
        { input: { text: 'test.only(cases)(\'c\')' } },
        { input: { text: 'value' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)

        const received = inspector.isEachInvocation({
          node: statement.expression,
        })

        expect(received)
          .toBeFalsy()
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractPropertyElementNodes()', () => {
    describe('should be the elements the property holds', () => {
      const cases = [
        {
          input: { text: 'const a = { betaCases: [1, 2] }' },
          expected: [
            ['value', 1],
            ['value', 2],
          ],
        },
        {
          input: { text: 'const a = { \'betaCases\': [3] }' },
          expected: [
            ['value', 3],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [declarator] = statement.declarations

        const received = inspector.extractPropertyElementNodes({
          elementNode: declarator.init,
          key: 'betaCases',
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractPropertyElementNodes()', () => {
    describe('should be empty', () => {
      const cases = [
        { input: { text: 'const a = { alphaCases: [1] }' } },
        { input: { text: 'const a = { betaCases: 2 }' } },
        { input: { text: 'const a = 3' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [declarator] = statement.declarations

        const received = inspector.extractPropertyElementNodes({
          elementNode: declarator.init,
          key: 'betaCases',
        })

        expect(received)
          .toHaveLength(0)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractPropertyNodes()', () => {
    describe('should be the properties whose key is written', () => {
      const cases = [
        {
          input: { text: 'const a = { alpha: 1, [beta]: 2, ...gamma }' },
          expected: [
            ['key.name', 'alpha'],
          ],
        },
        {
          input: { text: 'const a = { delta: 3, epsilon: 4 }' },
          expected: [
            ['key.name', 'delta'],
            ['key.name', 'epsilon'],
          ],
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [declarator] = statement.declarations

        const received = inspector.extractPropertyNodes({
          elementNode: declarator.init,
        })

        expect.each(received)
          .toHaveProperty.each(expected)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractPropertyNodes()', () => {
    describe('should be empty', () => {
      const cases = [
        { input: { text: 'const a = [1]' } },
        { input: { text: 'const a = 2' } },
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [declarator] = statement.declarations

        const received = inspector.extractPropertyNodes({
          elementNode: declarator.init,
        })

        expect(received)
          .toHaveLength(0)
      })
    })
  })
})

describe('EachNodeInspector', () => {
  describe('#extractKeyName()', () => {
    describe('should be the name of the key', () => {
      const cases = [
        {
          input: { text: 'const a = { alpha: 1 }' },
          expected: 'alpha',
        },
        {
          input: { text: 'const a = { \'beta-gamma\': 2 }' },
          expected: 'beta-gamma',
        },
        {
          input: { text: 'const a = { 3: 4 }' },
          expected: '3',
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
        const inspector = EachNodeInspector.create({
          sourceCode,
        })
        const [statement] = /** @type {Array<*>} */ (sourceCode.ast.body)
        const [declarator] = statement.declarations
        const [propertyNode] = declarator.init.properties

        const received = inspector.extractKeyName({
          propertyNode,
        })

        expect(received)
          .toBe(expected)
      })
    })
  })
})
