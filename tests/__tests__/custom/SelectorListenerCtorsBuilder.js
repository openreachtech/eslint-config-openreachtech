import SelectorListenerCtorsBuilder from '../../../lib/custom/SelectorListenerCtorsBuilder.js'

import SelectorListener from '../../../lib/custom/listeners/SelectorListener.js'

describe('SelectorListenerCtorsBuilder', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#messageSelectorLookup', () => {
        /**
         * @type {Array<{
         *   tally: ConstructorParameters<typeof SelectorListenerCtorsBuilder>[0]['messageSelectorLookup']
         * }>}
         */
        const cases = [
          {
            tally: {
              alpha: 'CallExpression',
              beta: 'MemberExpression',
            },
          },
          {
            tally: {
              gamma: 'ImportDeclaration',
            },
          },
        ]

        test.each(cases)('messageIds: $tally', ({ tally }) => {
          const envelope = {
            messageSelectorLookup: tally,
          }
          const received = new SelectorListenerCtorsBuilder(envelope)

          expect(received)
            .toHaveProperty('messageSelectorLookup', tally)
        })
      })
    })
  })
})

describe('SelectorListenerCtorsBuilder', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      const AlphaBuilder = class extends SelectorListenerCtorsBuilder {}
      const BetaBuilder = class extends SelectorListenerCtorsBuilder {}

      const cases = [
        { tally: { BuilderCtor: SelectorListenerCtorsBuilder } },
        { tally: { BuilderCtor: AlphaBuilder } },
        { tally: { BuilderCtor: BetaBuilder } },
      ]

      describe.each(cases)('BuilderCtor: $tally.BuilderCtor.name', ({ tally }) => {
        /**
         * @type {Array<{
         *   envelope: ConstructorParameters<typeof SelectorListenerCtorsBuilder>[0]
         * }>}
         */
        const envelopeCases = [
          {
            envelope: {
              messageSelectorLookup: { alpha: 'CallExpression' },
            },
          },
          {
            envelope: {
              messageSelectorLookup: { beta: 'MemberExpression' },
            },
          },
        ]

        test.each(envelopeCases)('messageIds: $envelope.messageSelectorLookup', ({ envelope }) => {
          const received = tally.BuilderCtor.create(envelope)

          expect(received)
            .toBeInstanceOf(tally.BuilderCtor)
        })
      })
    })

    describe('should call constructor', () => {
      /**
       * @type {Array<{
       *   tally: ConstructorParameters<typeof SelectorListenerCtorsBuilder>[0]
       * }>}
       */
      const cases = [
        {
          tally: {
            messageSelectorLookup: {
              alpha: 'CallExpression',
              beta: 'MemberExpression',
            },
          },
        },
        {
          tally: {
            messageSelectorLookup: {
              gamma: 'ImportDeclaration',
            },
          },
        },
      ]

      test.each(cases)('messageIds: $tally.messageSelectorLookup', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(SelectorListenerCtorsBuilder)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('SelectorListenerCtorsBuilder', () => {
  describe('.get:SelectorListenerCtor', () => {
    describe('when called as is', () => {
      test('should be the listener that reports by a selector', () => {
        const received = SelectorListenerCtorsBuilder.SelectorListenerCtor

        expect(received)
          .toBe(SelectorListener) // same reference
      })
    })
  })
})

describe('SelectorListenerCtorsBuilder', () => {
  describe('.inflateListenerCtor()', () => {
    describe('when .get:SelectorListenerCtor is not overridden', () => {
      describe('should bind the selector', () => {
        const cases = [
          {
            input: {
              selector: 'CallExpression',
              messageId: 'alpha',
            },
            expected: 'CallExpression',
          },
          {
            input: {
              selector: 'MemberExpression',
              messageId: 'beta',
            },
            expected: 'MemberExpression',
          },
        ]

        test.each(cases)('selector: $input.selector', ({ input, expected }) => {
          const ListenerCtor = SelectorListenerCtorsBuilder.inflateListenerCtor(input)

          const received = ListenerCtor.selector

          expect(received)
            .toBe(expected)
        })
      })

      describe('should bind the messageId', () => {
        const cases = [
          {
            input: {
              selector: 'CallExpression',
              messageId: 'alpha',
            },
            expected: 'alpha',
          },
          {
            input: {
              selector: 'MemberExpression',
              messageId: 'beta',
            },
            expected: 'beta',
          },
        ]

        test.each(cases)('messageId: $input.messageId', ({ input, expected }) => {
          const ListenerCtor = SelectorListenerCtorsBuilder.inflateListenerCtor(input)

          const received = ListenerCtor.messageId

          expect(received)
            .toBe(expected)
        })
      })
    })

    describe('should call .on() of the listener class', () => {
      const cases = [
        {
          input: {
            selector: 'CallExpression',
            messageId: 'alpha',
          },
          expected: 'CallExpression',
        },
        {
          input: {
            selector: 'MemberExpression',
            messageId: 'beta',
          },
          expected: 'MemberExpression',
        },
      ]

      test.each(cases)('selector: $input.selector', ({ input, expected }) => {
        const onSpy = jest.spyOn(SelectorListener, 'on')

        SelectorListenerCtorsBuilder.inflateListenerCtor(input)

        expect(onSpy)
          .toHaveBeenCalledWith(expected)
      })
    })

    describe('should call .by() of the listener class', () => {
      const cases = [
        {
          input: {
            selector: 'CallExpression',
            messageId: 'alpha',
          },
          expected: 'alpha',
        },
        {
          input: {
            selector: 'MemberExpression',
            messageId: 'beta',
          },
          expected: 'beta',
        },
      ]

      test.each(cases)('messageId: $input.messageId', ({ input, expected }) => {
        const bySpy = jest.spyOn(SelectorListener, 'by')

        SelectorListenerCtorsBuilder.inflateListenerCtor(input)

        expect(bySpy)
          .toHaveBeenCalledWith(expected)
      })
    })
  })
})

describe('SelectorListenerCtorsBuilder', () => {
  describe('#get:Ctor', () => {
    describe('should be own constructor', () => {
      const AlphaBuilder = class extends SelectorListenerCtorsBuilder {}
      const BetaBuilder = class extends SelectorListenerCtorsBuilder {}

      const cases = [
        { tally: { BuilderCtor: SelectorListenerCtorsBuilder } },
        { tally: { BuilderCtor: AlphaBuilder } },
        { tally: { BuilderCtor: BetaBuilder } },
      ]

      describe.each(cases)('BuilderCtor: $tally.BuilderCtor.name', ({ tally }) => {
        /**
         * @type {Array<{
         *   envelope: ConstructorParameters<typeof SelectorListenerCtorsBuilder>[0]
         * }>}
         */
        const envelopeCases = [
          {
            envelope: {
              messageSelectorLookup: { alpha: 'CallExpression' },
            },
          },
          {
            envelope: {
              messageSelectorLookup: { beta: 'MemberExpression' },
            },
          },
        ]

        test.each(envelopeCases)('messageIds: $envelope.messageSelectorLookup', ({ envelope }) => {
          const builder = new tally.BuilderCtor(envelope)

          const received = builder.Ctor

          expect(received)
            .toBe(tally.BuilderCtor) // same reference
        })
      })
    })
  })
})

describe('SelectorListenerCtorsBuilder', () => {
  describe('#buildListenerCtors()', () => {
    /**
     * @type {Array<{
     *   input: ConstructorParameters<typeof SelectorListenerCtorsBuilder>[0]
     *   expected: {
     *     selectors: Array<[string, string]>
     *     messageIds: Array<[string, string]>
     *   }
     * }>}
     */
    const cases = [
      {
        input: {
          messageSelectorLookup: {
            alpha: 'CallExpression',
            beta: 'MemberExpression',
          },
        },
        expected: {
          selectors: [
            ['selector', 'CallExpression'],
            ['selector', 'MemberExpression'],
          ],
          messageIds: [
            ['messageId', 'alpha'],
            ['messageId', 'beta'],
          ],
        },
      },
      {
        input: {
          messageSelectorLookup: {
            gamma: 'ImportDeclaration',
            delta: 'Identifier',
            epsilon: 'Literal',
          },
        },
        expected: {
          selectors: [
            ['selector', 'ImportDeclaration'],
            ['selector', 'Identifier'],
            ['selector', 'Literal'],
          ],
          messageIds: [
            ['messageId', 'gamma'],
            ['messageId', 'delta'],
            ['messageId', 'epsilon'],
          ],
        },
      },
    ]

    describe('should bind the selectors in the order of the lookup', () => {
      test.each(cases)('messageIds: $input.messageSelectorLookup', ({ input, expected }) => {
        const builder = SelectorListenerCtorsBuilder.create(input)

        const received = builder.buildListenerCtors()

        expect.each(received)
          .toHaveProperty.each(expected.selectors)
      })
    })

    describe('should bind the messageIds in the order of the lookup', () => {
      test.each(cases)('messageIds: $input.messageSelectorLookup', ({ input, expected }) => {
        const builder = SelectorListenerCtorsBuilder.create(input)

        const received = builder.buildListenerCtors()

        expect.each(received)
          .toHaveProperty.each(expected.messageIds)
      })
    })
  })
})
