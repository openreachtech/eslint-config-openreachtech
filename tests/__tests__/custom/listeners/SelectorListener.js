import BaseListener from '../../../../lib/custom/listeners/BaseListener.js'
import SelectorListener from '../../../../lib/custom/listeners/SelectorListener.js'

import StubRuleContext from '../../../stubs/StubRuleContext.js'

describe('SelectorListener', () => {
  describe('inheritance', () => {
    test('should be correct class', () => {
      const received = SelectorListener.prototype

      expect(received)
        .toBeInstanceOf(BaseListener)
    })
  })
})

describe('SelectorListener', () => {
  describe('.on()', () => {
    describe('should be a derived class of the receiver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            selector: 'CallExpression',
          },
          expected: SelectorListener,
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            selector: 'MemberExpression',
          },
          expected: AlphaSelectorListener,
        },
      ]

      test.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
        const DerivedListener = input.ListenerCtor.on(input.selector)

        const received = DerivedListener.prototype

        expect(received)
          .toBeInstanceOf(expected)
      })
    })

    describe('should keep the name of the receiver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            selector: 'CallExpression',
          },
          expected: 'SelectorListener',
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            selector: 'MemberExpression',
          },
          expected: 'AlphaSelectorListener',
        },
      ]

      test.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
        const received = input.ListenerCtor.on(input.selector)

        expect(received)
          .toHaveProperty('name', expected)
      })
    })

    describe('should bind the selector', () => {
      const cases = [
        {
          input: { selector: 'CallExpression' },
          expected: 'CallExpression',
        },
        {
          input: { selector: 'MemberExpression' },
          expected: 'MemberExpression',
        },
      ]

      test.each(cases)('selector: $input.selector', ({ input, expected }) => {
        const DerivedListener = SelectorListener.on(input.selector)

        const received = DerivedListener.selector

        expect(received)
          .toBe(expected)
      })
    })

    describe('should be memoized', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            selector: 'CallExpression',
          },
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            selector: 'MemberExpression',
          },
        },
      ]

      test.each(cases)('ListenerCtor: $input.ListenerCtor.name, selector: $input.selector', ({ input }) => {
        const expected = input.ListenerCtor.on(input.selector) // 1st call = memoized reference

        const received = input.ListenerCtor.on(input.selector) // 2nd call

        expect(received)
          .toBe(expected) // Same reference
      })
    })

    describe('should be a different class for a different selector', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            selector: 'CallExpression',
          },
          selectorCases: [
            { selector: 'MemberExpression' },
            { selector: 'Identifier' },
          ],
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            selector: 'MemberExpression',
          },
          selectorCases: [
            { selector: 'CallExpression' },
            { selector: 'Identifier' },
          ],
        },
      ]

      describe.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, selectorCases }) => {
        test.each(selectorCases)('selector: $selector', ({ selector }) => {
          const expected = input.ListenerCtor.on(input.selector)

          const received = input.ListenerCtor.on(selector)

          expect(received)
            .not.toBe(expected)
        })
      })
    })

    describe('should be a different class for a different receiver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        { input: { selector: 'CallExpression' } },
        { input: { selector: 'MemberExpression' } },
      ]

      test.each(cases)('selector: $input.selector', ({ input }) => {
        const expected = SelectorListener.on(input.selector)

        const received = AlphaSelectorListener.on(input.selector)

        expect(received)
          .not.toBe(expected)
      })
    })
  })
})

describe('SelectorListener', () => {
  describe('.by()', () => {
    describe('should be a derived class of the receiver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            messageId: 'alpha',
          },
          expected: SelectorListener,
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            messageId: 'beta',
          },
          expected: AlphaSelectorListener,
        },
      ]

      test.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
        const DerivedListener = input.ListenerCtor.by(input.messageId)

        const received = DerivedListener.prototype

        expect(received)
          .toBeInstanceOf(expected)
      })
    })

    describe('should keep the name of the receiver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            messageId: 'alpha',
          },
          expected: 'SelectorListener',
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            messageId: 'beta',
          },
          expected: 'AlphaSelectorListener',
        },
      ]

      test.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
        const received = input.ListenerCtor.by(input.messageId)

        expect(received)
          .toHaveProperty('name', expected)
      })
    })

    describe('should bind the messageId', () => {
      const cases = [
        {
          input: { messageId: 'alpha' },
          expected: 'alpha',
        },
        {
          input: { messageId: 'beta' },
          expected: 'beta',
        },
      ]

      test.each(cases)('messageId: $input.messageId', ({ input, expected }) => {
        const DerivedListener = SelectorListener.by(input.messageId)

        const received = DerivedListener.messageId

        expect(received)
          .toBe(expected)
      })
    })

    describe('should be memoized', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            messageId: 'alpha',
          },
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            messageId: 'beta',
          },
        },
      ]

      test.each(cases)('ListenerCtor: $input.ListenerCtor.name, messageId: $input.messageId', ({ input }) => {
        const expected = input.ListenerCtor.by(input.messageId) // 1st call = memoized reference

        const received = input.ListenerCtor.by(input.messageId) // 2nd call

        expect(received)
          .toBe(expected) // Same reference
      })
    })

    describe('should be a different class for a different messageId', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: {
            ListenerCtor: SelectorListener,
            messageId: 'alpha',
          },
          messageIdCases: [
            { messageId: 'beta' },
            { messageId: 'gamma' },
          ],
        },
        {
          input: {
            ListenerCtor: AlphaSelectorListener,
            messageId: 'beta',
          },
          messageIdCases: [
            { messageId: 'alpha' },
            { messageId: 'gamma' },
          ],
        },
      ]

      describe.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, messageIdCases }) => {
        test.each(messageIdCases)('messageId: $messageId', ({ messageId }) => {
          const expected = input.ListenerCtor.by(input.messageId)

          const received = input.ListenerCtor.by(messageId)

          expect(received)
            .not.toBe(expected)
        })
      })
    })

    describe('should be a different class for a different receiver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        { input: { messageId: 'alpha' } },
        { input: { messageId: 'beta' } },
      ]

      test.each(cases)('messageId: $input.messageId', ({ input }) => {
        const expected = SelectorListener.by(input.messageId)

        const received = AlphaSelectorListener.by(input.messageId)

        expect(received)
          .not.toBe(expected)
      })
    })
  })
})

describe('SelectorListener', () => {
  describe('.get:messageId', () => {
    describe('when not inherited', () => {
      const AlphaSelectorListener = class extends SelectorListener {}
      const BetaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: { ListenerCtor: SelectorListener },
          expected: 'SelectorListener.get:messageId must be inherited',
        },
        {
          input: { ListenerCtor: AlphaSelectorListener },
          expected: 'AlphaSelectorListener.get:messageId must be inherited',
        },
        {
          input: { ListenerCtor: BetaSelectorListener },
          expected: 'BetaSelectorListener.get:messageId must be inherited',
        },
      ]

      describe('should throw error', () => {
        test.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
          expect(() => input.ListenerCtor.messageId)
            .toThrow(expected)
        })
      })
    })
  })
})

describe('SelectorListener', () => {
  describe('.defineDeriverForSelector()', () => {
    describe('should derive from the Ctor handed to the deriver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: { Ctor: SelectorListener },
          expected: SelectorListener,
        },
        {
          input: { Ctor: AlphaSelectorListener },
          expected: AlphaSelectorListener,
        },
      ]

      test.each(cases)('Ctor: $input.Ctor.name', ({ input, expected }) => {
        const deriveArgs = {
          selector: 'CallExpression', // Neutral value. Which selector is bound is not under test
        }
        const deriver = SelectorListener.defineDeriverForSelector(deriveArgs)

        const DerivedListener = deriver(input)

        const received = DerivedListener.prototype

        expect(received)
          .toBeInstanceOf(expected)
      })
    })

    describe('should derive a class that binds the selector', () => {
      const cases = [
        {
          input: { selector: 'CallExpression' },
          expected: 'CallExpression',
        },
        {
          input: { selector: 'MemberExpression' },
          expected: 'MemberExpression',
        },
      ]

      test.each(cases)('selector: $input.selector', ({ input, expected }) => {
        const deriver = SelectorListener.defineDeriverForSelector(input)

        const DerivedListener = deriver({
          Ctor: SelectorListener,
        })

        const received = DerivedListener.selector

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('SelectorListener', () => {
  describe('.defineDeriverForMessageId()', () => {
    describe('should derive from the Ctor handed to the deriver', () => {
      const AlphaSelectorListener = class extends SelectorListener {}

      const cases = [
        {
          input: { Ctor: SelectorListener },
          expected: SelectorListener,
        },
        {
          input: { Ctor: AlphaSelectorListener },
          expected: AlphaSelectorListener,
        },
      ]

      test.each(cases)('Ctor: $input.Ctor.name', ({ input, expected }) => {
        const deriveArgs = {
          messageId: 'alpha', // Neutral value. Which messageId is bound is not under test
        }
        const deriver = SelectorListener.defineDeriverForMessageId(deriveArgs)

        const DerivedListener = deriver(input)

        const received = DerivedListener.prototype

        expect(received)
          .toBeInstanceOf(expected)
      })
    })

    describe('should derive a class that binds the messageId', () => {
      const cases = [
        {
          input: { messageId: 'alpha' },
          expected: 'alpha',
        },
        {
          input: { messageId: 'beta' },
          expected: 'beta',
        },
      ]

      test.each(cases)('messageId: $input.messageId', ({ input, expected }) => {
        const deriver = SelectorListener.defineDeriverForMessageId(input)

        const DerivedListener = deriver({
          Ctor: SelectorListener,
        })

        const received = DerivedListener.messageId

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('SelectorListener', () => {
  describe('#get:Ctor', () => {
    describe('should be own constructor', () => {
      const AlphaSelectorListener = class extends SelectorListener {}
      const BetaListener = SelectorListener.on('CallExpression')
        .by('beta')

      const cases = [
        { tally: { ListenerCtor: SelectorListener } },
        { tally: { ListenerCtor: AlphaSelectorListener } },
        { tally: { ListenerCtor: BetaListener } },
      ]

      describe.each(cases)('ListenerCtor: $tally.ListenerCtor.name', ({ tally }) => {
        const envelopeCases = [
          {
            envelope: {
              meta: {}, // Neutral value. The getter reads only the constructor
              context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0001.js' }),
            },
          },
          {
            envelope: {
              meta: {}, // Neutral value. The getter reads only the constructor
              context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0002.js' }),
            },
          },
        ]

        test.each(envelopeCases)('context.filename: $envelope.context.filename', ({ envelope }) => {
          const listener = tally.ListenerCtor.create(envelope)

          const received = listener.Ctor

          expect(received)
            .toBe(tally.ListenerCtor) // same reference
        })
      })
    })
  })
})

describe('SelectorListener', () => {
  describe('#reportLint()', () => {
    describe('should report the node with the bound messageId', () => {
      /** @type {ESLintType.Node} */
      const alphaNode = {
        type: 'Identifier',
        name: 'alpha',
      }

      /** @type {ESLintType.Node} */
      const betaNode = {
        type: 'Identifier',
        name: 'beta',
      }

      const cases = [
        {
          input: {
            selector: 'CallExpression',
            messageId: 'gamma',
          },
        },
        {
          input: {
            selector: 'MemberExpression',
            messageId: 'delta',
          },
        },
      ]

      describe.each(cases)('messageId: $input.messageId', ({ input }) => {
        const nodeCases = [
          {
            node: alphaNode,
            expected: {
              node: alphaNode,
              messageId: input.messageId,
            },
          },
          {
            node: betaNode,
            expected: {
              node: betaNode,
              messageId: input.messageId,
            },
          },
        ]

        test.each(nodeCases)('name: $node.name', ({ node, expected }) => {
          const DerivedListener = SelectorListener.on(input.selector)
            .by(input.messageId)
          const envelope = {
            meta: {}, // Neutral value. The method reads only the bound messageId
            context: StubRuleContext.create(),
          }
          const listener = DerivedListener.create(envelope)
          const invokeReportSpy = jest.spyOn(listener, 'invokeReport')

          listener.reportLint({ node })

          expect(invokeReportSpy)
            .toHaveBeenCalledWith(expected)
        })
      })
    })
  })
})
