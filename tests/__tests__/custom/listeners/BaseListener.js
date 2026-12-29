import BaseListener from '../../../../lib/custom/listeners/BaseListener.js'

import StubRuleContext from '../../../stubs/StubRuleContext.js'

describe('BaseListener', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#meta', () => {
        const cases = [
          { tally: { messages: { unexpected: 'Unexpected 001.' } } },
          { tally: { messages: { unexpected: 'Unexpected 002.' } } },
        ]

        test.each(cases)('meta.messages.unexpected: $tally.messages.unexpected', ({ tally }) => {
          const envelope = {
            meta: tally,
            context: StubRuleContext.create(),
          }
          const received = new BaseListener(envelope)

          expect(received)
            .toHaveProperty('meta', tally)
        })
      })

      describe('#context', () => {
        const cases = [
          { tally: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0001.js' }) },
          { tally: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0002.js' }) },
        ]

        test.each(cases)('context.filename: $tally.filename', ({ tally }) => {
          const envelope = {
            meta: {},
            context: tally,
          }
          const received = new BaseListener(envelope)

          expect(received)
            .toHaveProperty('context', tally)
        })
      })
    })
  })
})

describe('BaseListener', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      const AlphaListener = class extends BaseListener {}
      const BetaListener = class extends BaseListener {}

      const cases = [
        { tally: { ListenerCtor: BaseListener } },
        { tally: { ListenerCtor: AlphaListener } },
        { tally: { ListenerCtor: BetaListener } },
      ]

      describe.each(cases)('ListenerCtor: $tally.ListenerCtor.name', ({ tally }) => {
        const envelopeCases = [
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              context: StubRuleContext.create({
                filename: '/stub/cwd/lib/filename-0001.js',
              }),
            },
          },
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              context: StubRuleContext.create({
                filename: '/stub/cwd/lib/filename-0002.js',
              }),
            },
          },
        ]

        test.each(envelopeCases)('context.filename: $envelope.context.filename', ({ envelope }) => {
          const received = tally.ListenerCtor.create(envelope)

          expect(received)
            .toBeInstanceOf(tally.ListenerCtor)
        })
      })
    })

    describe('should call constructor', () => {
      const cases = [
        {
          tally: {
            meta: { messages: { unexpected: 'Unexpected 001.' } },
            context: StubRuleContext.create({
              filename: '/stub/cwd/lib/filename-0001.js',
            }),
          },
        },
        {
          tally: {
            meta: { messages: { unexpected: 'Unexpected 002.' } },
            context: StubRuleContext.create({
              filename: '/stub/cwd/lib/filename-0002.js',
            }),
          },
        },
      ]

      test.each(cases)('context.filename: $tally.context.filename', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(BaseListener)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('.get:selector', () => {
    describe('when not inherited', () => {
      const AlphaListener = class extends BaseListener {}
      const BetaListener = class extends BaseListener {}

      const cases = [
        {
          input: { ListenerCtor: BaseListener },
          expected: 'BaseListener.get:selector must be inherited',
        },
        {
          input: { ListenerCtor: AlphaListener },
          expected: 'AlphaListener.get:selector must be inherited',
        },
        {
          input: { ListenerCtor: BetaListener },
          expected: 'BetaListener.get:selector must be inherited',
        },
      ]

      test.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
        expect(() => input.ListenerCtor.selector)
          .toThrow(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:Ctor', () => {
    describe('should be own constructor', () => {
      const AlphaListener = class extends BaseListener {}
      const BetaListener = class extends BaseListener {}

      const cases = [
        { tally: { ListenerCtor: BaseListener } },
        { tally: { ListenerCtor: AlphaListener } },
        { tally: { ListenerCtor: BetaListener } },
      ]

      describe.each(cases)('ListenerCtor: $tally.ListenerCtor.name', ({ tally }) => {
        const envelopeCases = [
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              context: StubRuleContext.create({
                filename: '/stub/cwd/lib/filename-0001.js',
              }),
            },
          },
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              context: StubRuleContext.create({
                filename: '/stub/cwd/lib/filename-0002.js',
              }),
            },
          },
        ]

        test.each(envelopeCases)('context.filename: $envelope.context.filename', ({ envelope }) => {
          const listener = new tally.ListenerCtor(envelope)

          const received = listener.Ctor

          expect(received)
            .toBe(tally.ListenerCtor) // same reference
        })
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:filename', () => {
    describe('should be filename of the context', () => {
      const cases = [
        {
          input: { filename: '/stub/cwd/lib/filename-0001.js' },
          expected: '/stub/cwd/lib/filename-0001.js',
        },
        {
          input: { filename: '/stub/cwd/lib/filename-0002.js' },
          expected: '/stub/cwd/lib/filename-0002.js',
        },
      ]

      test.each(cases)('filename: $input.filename', ({ input, expected }) => {
        const envelope = {
          meta: {}, // Neutral value. The getter reads only the context
          context: StubRuleContext.create(input),
        }
        const listener = BaseListener.create(envelope)

        const received = listener.filename

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:physicalFilename', () => {
    describe('should be physicalFilename of the context', () => {
      const cases = [
        {
          input: { physicalFilename: '/stub/cwd/lib/physical-0001.js' },
          expected: '/stub/cwd/lib/physical-0001.js',
        },
        {
          input: { physicalFilename: '/stub/cwd/lib/physical-0002.js' },
          expected: '/stub/cwd/lib/physical-0002.js',
        },
      ]

      test.each(cases)('physicalFilename: $input.physicalFilename', ({ input, expected }) => {
        const envelope = {
          meta: {}, // Neutral value. The getter reads only the context
          context: StubRuleContext.create(input),
        }
        const listener = BaseListener.create(envelope)

        const received = listener.physicalFilename

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:cwd', () => {
    describe('should be cwd of the context', () => {
      const cases = [
        {
          input: { cwd: '/stub/cwd-0001' },
          expected: '/stub/cwd-0001',
        },
        {
          input: { cwd: '/stub/cwd-0002' },
          expected: '/stub/cwd-0002',
        },
      ]

      test.each(cases)('cwd: $input.cwd', ({ input, expected }) => {
        const envelope = {
          meta: {}, // Neutral value. The getter reads only the context
          context: StubRuleContext.create(input),
        }
        const listener = BaseListener.create(envelope)

        const received = listener.cwd

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:options', () => {
    describe('should be options of the context', () => {
      const alphaOptions = [{ max: 10 }]
      const betaOptions = [{ max: 20 }]

      const cases = [
        {
          input: { options: alphaOptions },
          expected: alphaOptions,
        },
        {
          input: { options: betaOptions },
          expected: betaOptions,
        },
      ]

      test.each(cases)('options: $input.options', ({ input, expected }) => {
        const envelope = {
          meta: {}, // Neutral value. The getter reads only the context
          context: StubRuleContext.create(input),
        }
        const listener = BaseListener.create(envelope)

        const received = listener.options

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:sourceCode', () => {
    describe('should be sourceCode of the context', () => {
      const alphaSourceCode = { text: 'const alpha = true' }
      const betaSourceCode = { text: 'const beta = true' }

      const cases = [
        {
          input: { sourceCode: alphaSourceCode },
          expected: alphaSourceCode,
        },
        {
          input: { sourceCode: betaSourceCode },
          expected: betaSourceCode,
        },
      ]

      test.each(cases)('sourceCode.text: $input.sourceCode.text', ({ input, expected }) => {
        const envelope = {
          meta: {}, // Neutral value. The getter reads only the context
          context: StubRuleContext.create(input),
        }
        const listener = BaseListener.create(envelope)

        const received = listener.sourceCode

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:settings', () => {
    describe('should be settings of the context', () => {
      const alphaSettings = { alpha: 'setting-0001' }
      const betaSettings = { beta: 'setting-0002' }

      const cases = [
        {
          input: { settings: alphaSettings },
          expected: alphaSettings,
        },
        {
          input: { settings: betaSettings },
          expected: betaSettings,
        },
      ]

      test.each(cases)('settings: $input.settings', ({ input, expected }) => {
        const envelope = {
          meta: {}, // Neutral value. The getter reads only the context
          context: StubRuleContext.create(input),
        }
        const listener = BaseListener.create(envelope)

        const received = listener.settings

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#get:languageOptions', () => {
    describe('should be languageOptions of the context', () => {
      const alphaLanguageOptions = { ecmaVersion: 2022 }
      const betaLanguageOptions = { ecmaVersion: 2024 }

      const cases = [
        {
          input: { languageOptions: alphaLanguageOptions },
          expected: alphaLanguageOptions,
        },
        {
          input: { languageOptions: betaLanguageOptions },
          expected: betaLanguageOptions,
        },
      ]

      test.each(cases)('languageOptions.ecmaVersion: $input.languageOptions.ecmaVersion', ({ input, expected }) => {
        const envelope = {
          meta: {}, // Neutral value. The getter reads only the context
          context: StubRuleContext.create(input),
        }
        const listener = BaseListener.create(envelope)

        const received = listener.languageOptions

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#invokeReport()', () => {
    describe('should delegate to #context.report()', () => {
      const cases = [
        {
          tally: {
            messageId: 'unexpected',
            loc: {
              line: 12,
              column: 4,
            },
          },
        },
        {
          tally: {
            messageId: 'forbidden',
            loc: {
              line: 34,
              column: 8,
            },
          },
        },
      ]

      test.each(cases)('messageId: $tally.messageId', ({ tally }) => {
        const context = StubRuleContext.create()
        const envelope = {
          meta: {}, // Neutral value. The method reads only the context
          context,
        }
        const listener = BaseListener.create(envelope)
        const reportSpy = jest.spyOn(context, 'report')

        listener.invokeReport(tally)

        expect(reportSpy)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#buildListenerEntry()', () => {
    describe('when .get:selector is not inherited', () => {
      describe('should throw error', () => {
        const AlphaListener = class extends BaseListener {}
        const BetaListener = class extends BaseListener {}

        const cases = [
          {
            input: { ListenerCtor: BaseListener },
            expected: 'BaseListener.get:selector must be inherited',
          },
          {
            input: { ListenerCtor: AlphaListener },
            expected: 'AlphaListener.get:selector must be inherited',
          },
          {
            input: { ListenerCtor: BetaListener },
            expected: 'BetaListener.get:selector must be inherited',
          },
        ]

        describe.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
          const CtorEnvelopeCases = [
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0001.js' }),
              },
            },
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0002.js' }),
              },
            },
          ]

          test.each(CtorEnvelopeCases)('context.filename: $CtorEnvelope.context.filename', ({ CtorEnvelope }) => {
            const listener = new input.ListenerCtor(CtorEnvelope)

            expect(() => listener.buildListenerEntry())
              .toThrow(expected)
          })
        })
      })
    })

    describe('when .get:selector is inherited', () => {
      describe('should be the entry', () => {
        const cases = [
          {
            override: { selector: 'CallExpression' },
            expected: [
              'CallExpression',
              expect.any(Function),
            ],
          },
          {
            override: { selector: 'MemberExpression' },
            expected: [
              'MemberExpression',
              expect.any(Function),
            ],
          },
        ]

        describe.each(cases)('selector: $override.selector', ({ override, expected }) => {
          const CtorEnvelopeCases = [
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0001.js' }),
              },
            },
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0002.js' }),
              },
            },
          ]

          test.each(CtorEnvelopeCases)('context.filename: $CtorEnvelope.context.filename', ({ CtorEnvelope }) => {
            const listener = new BaseListener(CtorEnvelope)

            jest.spyOn(BaseListener, 'selector', 'get')
              .mockReturnValue(override.selector)

            const received = listener.buildListenerEntry()

            expect(received)
              .toStrictEqual(expected)
          })
        })
      })

      describe('should call #reportLint()', () => {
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
            override: { selector: 'CallExpression' },
            input: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0001.js' }),
            },
          },
          {
            override: { selector: 'MemberExpression' },
            input: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0002.js' }),
            },
          },
        ]

        describe.each(cases)('selector: $override.selector', ({ override, input }) => {
          const nodeCases = [
            {
              node: alphaNode,
              expected: { node: alphaNode },
            },
            {
              node: betaNode,
              expected: { node: betaNode },
            },
          ]

          test.each(nodeCases)('name: $node.name', ({ node, expected }) => {
            const listener = new BaseListener(input)

            const reportLintSpy = jest.spyOn(listener, 'reportLint')
              .mockImplementation(() => {})

            jest.spyOn(BaseListener, 'selector', 'get')
              .mockReturnValue(override.selector)

            const [
              ,
              handler,
            ] = listener.buildListenerEntry()

            handler(node)

            expect(reportLintSpy)
              .toHaveBeenCalledWith(expected)
          })
        })
      })
    })
  })
})

describe('BaseListener', () => {
  describe('#reportLint()', () => {
    describe('when not inherited', () => {
      const AlphaListener = class extends BaseListener {}
      const BetaListener = class extends BaseListener {}

      const cases = [
        {
          input: { ListenerCtor: BaseListener },
          expected: 'BaseListener#reportLint() must be inherited',
        },
        {
          input: { ListenerCtor: AlphaListener },
          expected: 'AlphaListener#reportLint() must be inherited',
        },
        {
          input: { ListenerCtor: BetaListener },
          expected: 'BetaListener#reportLint() must be inherited',
        },
      ]

      describe.each(cases)('ListenerCtor: $input.ListenerCtor.name', ({ input, expected }) => {
        /**
         * @type {Array<{
         *   CtorEnvelope: ConstructorParameters<typeof BaseListener>[0]
         * }>}
         */
        const CtorEnvelopeCases = [
          {
            CtorEnvelope: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              context: StubRuleContext.create({
                filename: '/stub/cwd/lib/filename-0001.js',
              }),
            },
          },
          {
            CtorEnvelope: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              context: StubRuleContext.create({
                filename: '/stub/cwd/lib/filename-0002.js',
              }),
            },
          },
        ]

        describe.each(CtorEnvelopeCases)('context.filename: $CtorEnvelope.context.filename', ({ CtorEnvelope }) => {
          /**
           * @type {Array<{
           *   node: Parameters<BaseListener['reportLint']>[0]['node']
           * }>}
           */
          const nodeCases = [
            {
              node: {
                type: 'Identifier',
                name: 'alpha',
              },
            },
            {
              node: {
                type: 'Identifier',
                name: 'beta',
              },
            },
          ]

          test.each(nodeCases)('node.name: $node.name', ({ node }) => {
            const listener = new input.ListenerCtor(CtorEnvelope)

            const envelope = {
              node,
            }

            expect(() => listener.reportLint(envelope))
              .toThrow(expected)
          })
        })
      })
    })
  })
})
