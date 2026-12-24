import ESLintRuleBuilder from '../../../lib/custom/ESLintRuleBuilder.js'

import BaseListener from '../../../lib/custom/listeners/BaseListener.js'

import StubRuleContext from '../../stubs/StubRuleContext.js'

describe('ESLintRuleBuilder', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#meta', () => {
        const cases = [
          { tally: { messages: { unexpected: 'Unexpected 001.' } } },
          { tally: { messages: { unexpected: 'Unexpected 002.' } } },
          { tally: { messages: { unexpected: 'Unexpected 003.' } } },
          { tally: { messages: { unexpected: 'Unexpected 004.' } } },
        ]

        test.each(cases)('meta.messages.unexpected: $tally.messages.unexpected', ({ tally }) => {
          const envelope = {
            meta: tally,
            ListenerCtors: [],
          }
          const received = new ESLintRuleBuilder(envelope)

          expect(received)
            .toHaveProperty('meta', tally)
        })
      })

      describe('#ListenerCtors', () => {
        const AlphaListener = class extends BaseListener {}
        const BetaListener = class extends BaseListener {}
        const GammaListener = class extends BaseListener {}

        const cases = [
          {
            tally: [
              AlphaListener,
              BetaListener,
              GammaListener,
            ],
          },
          {
            tally: [
              BetaListener,
              GammaListener,
            ],
          },
          {
            tally: [
              GammaListener,
            ],
          },
        ]

        test.each(cases)('ListenerCtors[0]: $tally.0.name', ({ tally }) => {
          const envelope = {
            meta: {},
            ListenerCtors: tally,
          }
          const received = new ESLintRuleBuilder(envelope)

          expect(received)
            .toHaveProperty('ListenerCtors', tally)
        })
      })
    })
  })
})

describe('ESLintRuleBuilder', () => {
  describe('.create()', () => {
    const AlphaListener = class extends BaseListener {}
    const BetaListener = class extends BaseListener {}
    const GammaListener = class extends BaseListener {}

    describe('should be an instance of own class', () => {
      const AlphaESLintRuleBuilder = class extends ESLintRuleBuilder {}
      const BetaESLintRuleBuilder = class extends ESLintRuleBuilder {}

      const cases = [
        { tally: { RuleBuilderCtor: ESLintRuleBuilder } },
        { tally: { RuleBuilderCtor: AlphaESLintRuleBuilder } },
        { tally: { RuleBuilderCtor: BetaESLintRuleBuilder } },
      ]

      describe.each(cases)('RuleBuilderCtor: $tally.RuleBuilderCtor.name', ({ tally }) => {
        const envelopeCases = [
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              ListenerCtors: [
                AlphaListener,
                BetaListener,
                GammaListener,
              ],
            },
          },
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              ListenerCtors: [
                BetaListener,
                GammaListener,
              ],
            },
          },
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 003.' } },
              ListenerCtors: [
                GammaListener,
              ],
            },
          },
          {
            envelope: {
              meta: { messages: { unexpected: 'Unexpected 004.' } },
              ListenerCtors: [],
            },
          },
        ]

        test.each(envelopeCases)('ListenerCtors[0]: $envelope.ListenerCtors.0.name', ({ envelope }) => {
          const received = tally.RuleBuilderCtor.create(envelope)

          expect(received)
            .toBeInstanceOf(tally.RuleBuilderCtor)
        })
      })
    })

    describe('should call constructor', () => {
      const cases = [
        {
          tally: {
            meta: { messages: { unexpected: 'Unexpected 001.' } },
            ListenerCtors: [
              AlphaListener,
              BetaListener,
              GammaListener,
            ],
          },
        },
        {
          tally: {
            meta: { messages: { unexpected: 'Unexpected 002.' } },
            ListenerCtors: [
              BetaListener,
              GammaListener,
            ],
          },
        },
        {
          tally: {
            meta: { messages: { unexpected: 'Unexpected 003.' } },
            ListenerCtors: [
              GammaListener,
            ],
          },
        },
        {
          tally: {
            meta: { messages: { unexpected: 'Unexpected 004.' } },
            ListenerCtors: [],
          },
        },
      ]

      test.each(cases)('ListenerCtors[0]: $tally.ListenerCtors.0.name', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(ESLintRuleBuilder)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('ESLintRuleBuilder', () => {
  describe('#buildRule()', () => {
    const AlphaListener = class extends BaseListener {
      /** @override */
      static get selector () {
        return 'CallExpression'
      }
    }
    const BetaListener = class extends BaseListener {
      /** @override */
      static get selector () {
        return 'MemberExpression'
      }
    }
    const GammaListener = class extends BaseListener {
      /** @override */
      static get selector () {
        return 'ImportDeclaration'
      }
    }

    const firstMeta = {
      messages: {
        unexpected: 'Unexpected 001.',
      },
    }
    const secondMeta = {
      messages: {
        unexpected: 'Unexpected 002.',
      },
    }
    const thirdMeta = {
      messages: {
        unexpected: 'Unexpected 003.',
      },
    }

    describe('should build the structure of the rule', () => {
      const fourthMeta = {
        messages: {
          unexpected: 'Unexpected 004.',
        },
      }

      const firstCreateRuleBuilder = () => ({})
      const secondCreateRuleBuilder = () => ({})
      const thirdCreateRuleBuilder = () => ({})
      const fourthCreateRuleBuilder = () => ({})

      const cases = [
        {
          override: { createRuleBuilder: firstCreateRuleBuilder },
          input: {
            meta: firstMeta,
            ListenerCtors: [
              AlphaListener,
              BetaListener,
              GammaListener,
            ],
          },
          expected: {
            meta: firstMeta,
            create: firstCreateRuleBuilder,
          },
        },
        {
          override: { createRuleBuilder: secondCreateRuleBuilder },
          input: {
            meta: secondMeta,
            ListenerCtors: [
              BetaListener,
              GammaListener,
            ],
          },
          expected: {
            meta: secondMeta,
            create: secondCreateRuleBuilder,
          },
        },
        {
          override: { createRuleBuilder: thirdCreateRuleBuilder },
          input: {
            meta: thirdMeta,
            ListenerCtors: [
              GammaListener,
            ],
          },
          expected: {
            meta: thirdMeta,
            create: thirdCreateRuleBuilder,
          },
        },
        {
          override: { createRuleBuilder: fourthCreateRuleBuilder },
          input: {
            meta: fourthMeta,
            ListenerCtors: [],
          },
          expected: {
            meta: fourthMeta,
            create: fourthCreateRuleBuilder,
          },
        },
      ]

      test.each(cases)('meta.messages.unexpected: $input.meta.messages.unexpected', ({ override, input, expected }) => {
        const builder = new ESLintRuleBuilder(input)

        jest.spyOn(builder, 'defineCreateRuleBuilder')
          .mockReturnValue(override.createRuleBuilder)

        const received = builder.buildRule()

        expect(received)
          .toEqual(expected)
      })
    })

    describe('should build the rule via defined handler', () => {
      const firstContext = StubRuleContext.create({
        filename: '/stub/cwd/lib/filename-0001.js',
      })
      const secondContext = StubRuleContext.create({
        filename: '/stub/cwd/lib/filename-0002.js',
      })
      const thirdContext = StubRuleContext.create({
        filename: '/stub/cwd/lib/filename-0003.js',
      })
      const fourthContext = StubRuleContext.create({
        filename: '/stub/cwd/lib/filename-0004.js',
      })

      describe('with two ListenerCtors', () => {
        describe('should return the listener lookup', () => {
          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof ESLintRuleBuilder>[0]
           *   expected: Record<string, ESLintType.Handler>
           * }>}
           */
          const cases = [
            {
              input: {
                meta: firstMeta,
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                ],
              },
              expected: {
                CallExpression: expect.any(Function),
                MemberExpression: expect.any(Function),
              },
            },
            {
              input: {
                meta: secondMeta,
                ListenerCtors: [
                  BetaListener,
                  GammaListener,
                ],
              },
              expected: {
                MemberExpression: expect.any(Function),
                ImportDeclaration: expect.any(Function),
              },
            },
          ]

          describe.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ input, expected }) => {
            const contextCases = [
              { context: firstContext },
              { context: secondContext },
            ]

            test.each(contextCases)('context.filename: $context.filename', ({ context }) => {
              const builder = new ESLintRuleBuilder(input)
              const rule = builder.buildRule()

              const received = rule.create(context)

              expect(received)
                .toStrictEqual(expected)
            })
          })
        })

        describe('should call .create() of each listener', () => {
          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof ESLintRuleBuilder>[0]
           *   contextCases: Array<{
           *     context: ESLintType.RuleContext
           *     expected: {
           *       meta: ESLintType.RuleMeta
           *       context: ESLintType.RuleContext
           *     }
           *   }>
           * }>}
           */
          const cases = [
            {
              input: {
                meta: firstMeta,
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                ],
              },
              contextCases: [
                {
                  context: firstContext,
                  expected: {
                    meta: firstMeta,
                    context: firstContext,
                  },
                },
                {
                  context: secondContext,
                  expected: {
                    meta: firstMeta,
                    context: secondContext,
                  },
                },
              ],
            },
            {
              input: {
                meta: secondMeta,
                ListenerCtors: [
                  BetaListener,
                  GammaListener,
                ],
              },
              contextCases: [
                {
                  context: thirdContext,
                  expected: {
                    meta: secondMeta,
                    context: thirdContext,
                  },
                },
                {
                  context: fourthContext,
                  expected: {
                    meta: secondMeta,
                    context: fourthContext,
                  },
                },
              ],
            },
          ]

          describe.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ input, contextCases }) => {
            test.each(contextCases)('context.filename: $context.filename', ({ context, expected }) => {
              const builder = new ESLintRuleBuilder(input)
              const rule = builder.buildRule()

              const [
                FirstListenerCtor,
                SecondListenerCtor,
              ] = input.ListenerCtors

              const firstCreateSpy = jest.spyOn(FirstListenerCtor, 'create')
              const secondCreateSpy = jest.spyOn(SecondListenerCtor, 'create')

              rule.create(context)

              expect(firstCreateSpy)
                .toHaveBeenCalledWith(expected)
              expect(secondCreateSpy)
                .toHaveBeenCalledWith(expected)

              expect(firstCreateSpy)
                .toHaveBeenCalledTimes(1)
              expect(secondCreateSpy)
                .toHaveBeenCalledTimes(1)
            })
          })
        })
      })

      describe('with one ListenerCtor', () => {
        describe('should return the listener lookup', () => {
          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof ESLintRuleBuilder>[0]
           *   expected: Record<string, ESLintType.Handler>
           * }>}
           */
          const cases = [
            {
              input: {
                meta: firstMeta,
                ListenerCtors: [
                  AlphaListener,
                ],
              },
              expected: {
                CallExpression: expect.any(Function),
              },
            },
            {
              input: {
                meta: secondMeta,
                ListenerCtors: [
                  BetaListener,
                ],
              },
              expected: {
                MemberExpression: expect.any(Function),
              },
            },
            {
              input: {
                meta: thirdMeta,
                ListenerCtors: [
                  GammaListener,
                ],
              },
              expected: {
                ImportDeclaration: expect.any(Function),
              },
            },
          ]

          describe.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ input, expected }) => {
            const contextCases = [
              { context: firstContext },
              { context: secondContext },
            ]

            test.each(contextCases)('context.filename: $context.filename', ({ context }) => {
              const builder = new ESLintRuleBuilder(input)
              const rule = builder.buildRule()

              const received = rule.create(context)

              expect(received)
                .toStrictEqual(expected)
            })
          })
        })

        describe('should call .create() of each listener', () => {
          const fifthContext = StubRuleContext.create({
            filename: '/stub/cwd/lib/filename-0005.js',
          })

          const sixthContext = StubRuleContext.create({
            filename: '/stub/cwd/lib/filename-0006.js',
          })

          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof ESLintRuleBuilder>[0]
           *   contextCases: Array<{
           *     context: ESLintType.RuleContext
           *     expected: {
           *       meta: ESLintType.RuleMeta
           *       context: ESLintType.RuleContext
           *     }
           *   }>
           * }>}
           */
          const cases = [
            {
              input: {
                meta: firstMeta,
                ListenerCtors: [
                  AlphaListener,
                ],
              },
              contextCases: [
                {
                  context: firstContext,
                  expected: {
                    meta: firstMeta,
                    context: firstContext,
                  },
                },
                {
                  context: secondContext,
                  expected: {
                    meta: firstMeta,
                    context: secondContext,
                  },
                },
              ],
            },
            {
              input: {
                meta: secondMeta,
                ListenerCtors: [
                  BetaListener,
                ],
              },
              contextCases: [
                {
                  context: thirdContext,
                  expected: {
                    meta: secondMeta,
                    context: thirdContext,
                  },
                },
                {
                  context: fourthContext,
                  expected: {
                    meta: secondMeta,
                    context: fourthContext,
                  },
                },
              ],
            },
            {
              input: {
                meta: thirdMeta,
                ListenerCtors: [
                  GammaListener,
                ],
              },
              contextCases: [
                {
                  context: fifthContext,
                  expected: {
                    meta: thirdMeta,
                    context: fifthContext,
                  },
                },
                {
                  context: sixthContext,
                  expected: {
                    meta: thirdMeta,
                    context: sixthContext,
                  },
                },
              ],
            },
          ]

          describe.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ input, contextCases }) => {
            test.each(contextCases)('context.filename: $context.filename', ({ context, expected }) => {
              const builder = new ESLintRuleBuilder(input)
              const rule = builder.buildRule()

              const [
                ListenerCtor,
              ] = input.ListenerCtors

              const createSpy = jest.spyOn(ListenerCtor, 'create')

              rule.create(context)

              expect(createSpy)
                .toHaveBeenCalledWith(expected)
              expect(createSpy)
                .toHaveBeenCalledTimes(1)
            })
          })
        })
      })

      describe('with no ListenerCtors', () => {
        const cases = [
          {
            input: {
              meta: firstMeta,
              ListenerCtors: [],
            },
          },
          {
            input: {
              meta: secondMeta,
              ListenerCtors: [],
            },
          },
        ]

        describe('should return the empty listener lookup', () => {
          describe.each(cases)('meta.messages.unexpected: $input.meta.messages.unexpected', ({ input }) => {
            const contextCases = [
              { context: firstContext },
              { context: secondContext },
            ]

            test.each(contextCases)('context.filename: $context.filename', ({ context }) => {
              const builder = new ESLintRuleBuilder(input)
              const rule = builder.buildRule()

              const received = rule.create(context)

              expect(received)
                .toStrictEqual({})
            })
          })
        })

        describe('should not create any listener', () => {
          describe.each(cases)('meta.messages.unexpected: $input.meta.messages.unexpected', ({ input }) => {
            const contextCases = [
              { context: firstContext },
              { context: secondContext },
            ]

            test.each(contextCases)('context.filename: $context.filename', ({ context }) => {
              const builder = new ESLintRuleBuilder(input)
              const rule = builder.buildRule()

              const createSpy = jest.spyOn(BaseListener, 'create')

              rule.create(context)

              expect(createSpy)
                .not
                .toHaveBeenCalled()
            })
          })
        })
      })
    })
  })
})

describe('ESLintRuleBuilder', () => {
  describe('#defineCreateRuleBuilder()', () => {
    const AlphaListener = class extends BaseListener {}
    const BetaListener = class extends BaseListener {}
    const GammaListener = class extends BaseListener {}

    describe('when called as is', () => {
      describe('should define the function', () => {
        const cases = [
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              ListenerCtors: [
                AlphaListener,
                BetaListener,
                GammaListener,
              ],
            },
          },
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              ListenerCtors: [
                BetaListener,
                GammaListener,
              ],
            },
          },
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 003.' } },
              ListenerCtors: [
                GammaListener,
              ],
            },
          },
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 004.' } },
              ListenerCtors: [],
            },
          },
        ]

        test.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ input }) => {
          const builder = new ESLintRuleBuilder(input)

          const received = builder.defineCreateRuleBuilder()

          expect(received)
            .toBeInstanceOf(Function)
        })
      })
    })

    describe('when #buildListenerLookup() is overridden', () => {
      describe('should return the listener lookup', () => {
        const alphaListenerLookup = {
          CallExpression: () => {},
        }

        const betaListenerLookup = {
          MemberExpression: () => {},
        }

        const AlphaESLintRuleBuilder = class extends ESLintRuleBuilder {
          /** @override */
          buildListenerLookup () {
            return alphaListenerLookup
          }
        }

        const BetaESLintRuleBuilder = class extends ESLintRuleBuilder {
          /** @override */
          buildListenerLookup () {
            return betaListenerLookup
          }
        }

        const cases = [
          {
            input: { BuilderCtor: AlphaESLintRuleBuilder },
            expected: alphaListenerLookup,
          },
          {
            input: { BuilderCtor: BetaESLintRuleBuilder },
            expected: betaListenerLookup,
          },
        ]

        describe.each(cases)('BuilderCtor: $input.BuilderCtor.name', ({ input, expected }) => {
          /**
           * @type {Array<{
           *   CtorEnvelope: ConstructorParameters<typeof ESLintRuleBuilder>[0]
           * }>}
           */
          const CtorEnvelopeCases = [
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                  GammaListener,
                ],
              },
            },
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [
                  BetaListener,
                  GammaListener,
                ],
              },
            },
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 003.' } },
                ListenerCtors: [
                  GammaListener,
                ],
              },
            },
            {
              CtorEnvelope: {
                meta: { messages: { unexpected: 'Unexpected 004.' } },
                ListenerCtors: [],
              },
            },
          ]

          test.each(CtorEnvelopeCases)('ListenerCtors[0]: $CtorEnvelope.ListenerCtors.0.name', ({ CtorEnvelope }) => {
            const builder = new input.BuilderCtor(CtorEnvelope)

            const stubContext = StubRuleContext.create()

            const createRuleBuilder = builder.defineCreateRuleBuilder()
            const received = createRuleBuilder(stubContext)

            expect(received)
              .toBe(expected) // Same reference
          })
        })
      })
    })

    describe('when .get:selector is not inherited', () => {
      describe('should throw error', () => {
        const cases = [
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              ListenerCtors: [
                AlphaListener,
                BetaListener,
                GammaListener,
              ],
            },
            expected: 'AlphaListener.get:selector must be inherited',
          },
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              ListenerCtors: [
                BetaListener,
                GammaListener,
              ],
            },
            expected: 'BetaListener.get:selector must be inherited',
          },
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 003.' } },
              ListenerCtors: [
                GammaListener,
              ],
            },
            expected: 'GammaListener.get:selector must be inherited',
          },
        ]

        describe.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ input, expected }) => {
          /**
           * @type {Array<{
           *   context: ESLintType.RuleContext
           * }>}
           */
          const contextCases = [
            { context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0001.js' }) },
            { context: StubRuleContext.create({ filename: '/stub/cwd/lib/filename-0002.js' }) },
          ]

          test.each(contextCases)('context.filename: $context.filename', ({ context }) => {
            const builder = new ESLintRuleBuilder(input)

            const createRuleBuilder = builder.defineCreateRuleBuilder()

            expect(() => createRuleBuilder(context))
              .toThrow(expected)
          })
        })
      })
    })

    describe('when .get:selector is inherited', () => {
      describe('should hand the context to #buildListenerLookup()', () => {
        const alphaContext = StubRuleContext.create({
          filename: '/stub/cwd/lib/filename-0001.js',
        })

        const betaContext = StubRuleContext.create({
          filename: '/stub/cwd/lib/filename-0002.js',
        })

        const cases = [
          {
            override: { selector: 'CallExpression' },
            input: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              ListenerCtors: [
                AlphaListener,
                BetaListener,
                GammaListener,
              ],
            },
          },
          {
            override: { selector: 'MemberExpression' },
            input: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              ListenerCtors: [
                BetaListener,
                GammaListener,
              ],
            },
          },
          {
            override: { selector: 'ImportDeclaration' },
            input: {
              meta: { messages: { unexpected: 'Unexpected 003.' } },
              ListenerCtors: [
                GammaListener,
              ],
            },
          },
          {
            override: { selector: 'ExportDefaultDeclaration' },
            input: {
              meta: { messages: { unexpected: 'Unexpected 004.' } },
              ListenerCtors: [],
            },
          },
        ]

        describe.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ override, input }) => {
          /**
           * @type {Array<{
           *   context: ESLintType.RuleContext
           *   expected: {
           *     context: ESLintType.RuleContext
           *   }
           * }>}
           */
          const contextCases = [
            {
              context: alphaContext,
              expected: { context: alphaContext },
            },
            {
              context: betaContext,
              expected: { context: betaContext },
            },
          ]

          test.each(contextCases)('context.filename: $context.filename', ({ context, expected }) => {
            jest.spyOn(BaseListener, 'selector', 'get')
              .mockReturnValue(override.selector)

            const builder = new ESLintRuleBuilder(input)

            const buildListenerLookupSpy = jest.spyOn(builder, 'buildListenerLookup')

            const createRuleBuilder = builder.defineCreateRuleBuilder()
            createRuleBuilder(context)

            expect(buildListenerLookupSpy)
              .toHaveBeenCalledWith(expected)
          })
        })
      })
    })
  })
})

describe('ESLintRuleBuilder', () => {
  describe('#buildListenerLookup()', () => {
    const AlphaListener = class extends BaseListener {
      /** @override */
      static get selector () {
        return 'CallExpression'
      }
    }
    const BetaListener = class extends BaseListener {
      /** @override */
      static get selector () {
        return 'MemberExpression'
      }
    }
    const GammaListener = class extends BaseListener {
      /** @override */
      static get selector () {
        return 'ImportDeclaration'
      }
    }

    const firstMeta = {
      messages: {
        unexpected: 'Unexpected 001.',
      },
    }
    const secondMeta = {
      messages: {
        unexpected: 'Unexpected 002.',
      },
    }
    const thirdMeta = {
      messages: {
        unexpected: 'Unexpected 003.',
      },
    }

    const firstContext = StubRuleContext.create({
      filename: '/stub/cwd/lib/filename-0001.js',
    })
    const secondContext = StubRuleContext.create({
      filename: '/stub/cwd/lib/filename-0002.js',
    })

    describe('should key each handler by selector of its listener', () => {
      const cases = [
        {
          input: {
            meta: firstMeta,
            ListenerCtors: [
              AlphaListener,
              BetaListener,
              GammaListener,
            ],
          },
          expected: {
            CallExpression: expect.any(Function),
            MemberExpression: expect.any(Function),
            ImportDeclaration: expect.any(Function),
          },
        },
        {
          input: {
            meta: secondMeta,
            ListenerCtors: [
              BetaListener,
              GammaListener,
            ],
          },
          expected: {
            MemberExpression: expect.any(Function),
            ImportDeclaration: expect.any(Function),
          },
        },
        {
          input: {
            meta: thirdMeta,
            ListenerCtors: [
              GammaListener,
            ],
          },
          expected: {
            ImportDeclaration: expect.any(Function),
          },
        },
        {
          input: {
            meta: { messages: { unexpected: 'Unexpected 004.' } },
            ListenerCtors: [],
          },
          expected: {},
        },
      ]

      describe.each(cases)('ListenerCtors[0]: $input.ListenerCtors.0.name', ({ input, expected }) => {
        const contextCases = [
          { context: firstContext },
          { context: secondContext },
        ]

        test.each(contextCases)('context.filename: $context.filename', ({ context }) => {
          const builder = new ESLintRuleBuilder(input)

          const envelope = {
            context,
          }

          const received = builder.buildListenerLookup(envelope)

          expect(received)
            .toStrictEqual(expected)
        })
      })
    })

    describe('should call .create() of each listener class', () => {
      describe('with two ListenerCtors', () => {
        const cases = [
          {
            input: {
              BuilderCtor: {
                meta: firstMeta,
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                ],
              },
              buildListenerLookup: {
                context: firstContext,
              },
            },
            expected: {
              meta: firstMeta,
              context: firstContext,
            },
          },
          {
            input: {
              BuilderCtor: {
                meta: secondMeta,
                ListenerCtors: [
                  BetaListener,
                  GammaListener,
                ],
              },
              buildListenerLookup: {
                context: secondContext,
              },
            },
            expected: {
              meta: secondMeta,
              context: secondContext,
            },
          },
        ]

        test.each(cases)('ListenerCtors[0]: $input.BuilderCtor.ListenerCtors.0.name', ({ input, expected }) => {
          const [
            FirstListenerCtor,
            SecondListenerCtor,
          ] = input.BuilderCtor.ListenerCtors

          const firstCreateSpy = jest.spyOn(FirstListenerCtor, 'create')
          const secondCreateSpy = jest.spyOn(SecondListenerCtor, 'create')

          const builder = new ESLintRuleBuilder(input.BuilderCtor)

          builder.buildListenerLookup(input.buildListenerLookup)

          expect(firstCreateSpy)
            .toHaveBeenCalledWith(expected)
          expect(secondCreateSpy)
            .toHaveBeenCalledWith(expected)

          expect(firstCreateSpy)
            .toHaveBeenCalledTimes(1)
          expect(secondCreateSpy)
            .toHaveBeenCalledTimes(1)
        })
      })

      describe('with one ListenerCtor', () => {
        const thirdContext = StubRuleContext.create({
          filename: '/stub/cwd/lib/filename-0003.js',
        })

        const cases = [
          {
            input: {
              BuilderCtor: {
                meta: firstMeta,
                ListenerCtors: [
                  AlphaListener,
                ],
              },
              buildListenerLookup: {
                context: firstContext,
              },
            },
            expected: {
              meta: firstMeta,
              context: firstContext,
            },
          },
          {
            input: {
              BuilderCtor: {
                meta: secondMeta,
                ListenerCtors: [
                  BetaListener,
                ],
              },
              buildListenerLookup: {
                context: secondContext,
              },
            },
            expected: {
              meta: secondMeta,
              context: secondContext,
            },
          },
          {
            input: {
              BuilderCtor: {
                meta: thirdMeta,
                ListenerCtors: [
                  GammaListener,
                ],
              },
              buildListenerLookup: {
                context: thirdContext,
              },
            },
            expected: {
              meta: thirdMeta,
              context: thirdContext,
            },
          },
        ]

        test.each(cases)('ListenerCtors[0]: $input.BuilderCtor.ListenerCtors.0.name', ({ input, expected }) => {
          const [
            ListenerCtor,
          ] = input.BuilderCtor.ListenerCtors
          const createSpy = jest.spyOn(ListenerCtor, 'create')

          const builder = new ESLintRuleBuilder(input.BuilderCtor)

          builder.buildListenerLookup(input.buildListenerLookup)

          expect(createSpy)
            .toHaveBeenCalledWith(expected)
          expect(createSpy)
            .toHaveBeenCalledTimes(1)
        })
      })

      describe('with no ListenerCtors', () => {
        const cases = [
          {
            input: {
              meta: firstMeta,
              ListenerCtors: [],
            },
          },
          {
            input: {
              meta: secondMeta,
              ListenerCtors: [],
            },
          },
        ]

        describe.each(cases)('meta.messages.unexpected: $input.meta.messages.unexpected', ({ input }) => {
          const contextCases = [
            { context: firstContext },
            { context: secondContext },
          ]

          test.each(contextCases)('context.filename: $context.filename', ({ context }) => {
            const createSpy = jest.spyOn(BaseListener, 'create')

            const builder = new ESLintRuleBuilder(input)

            const envelope = {
              context,
            }

            builder.buildListenerLookup(envelope)

            expect(createSpy)
              .not
              .toHaveBeenCalled()
          })
        })
      })
    })

    describe('should call context.report() through the listener', () => {
      const BaseReportingListener = class extends BaseListener {
        /**
         * @override
         * @param {{
         *   node: ESLintType.Node
         * }} params - Parameters.
         */
        reportLint ({
          node,
        }) {
          this.context.report({
            node,
            message: `Reported by ${this.Ctor.name}.`,
          })
        }
      }

      const AlphaReportingListener = class extends BaseReportingListener {
        /** @override */
        static get selector () {
          return 'CallExpression'
        }
      }
      const BetaReportingListener = class extends BaseReportingListener {
        /** @override */
        static get selector () {
          return 'MemberExpression'
        }
      }
      const GammaReportingListener = class extends BaseReportingListener {
        /** @override */
        static get selector () {
          return 'ImportDeclaration'
        }
      }

      /** @type {Parameters<BaseListener['reportLint']>[0]['node']} */
      const alphaNode = {
        type: 'Identifier',
        name: 'alpha',
      }

      /** @type {Parameters<BaseListener['reportLint']>[0]['node']} */
      const betaNode = {
        type: 'Identifier',
        name: 'beta',
      }

      const stubContext = StubRuleContext.create({
        filename: '/stub/cwd/lib/filename-0001.js',
      })

      const cases = [
        {
          input: {
            meta: { messages: { unexpected: 'Unexpected 001.' } },
            ListenerCtors: [
              AlphaReportingListener,
              BetaReportingListener,
              GammaReportingListener,
            ],
          },
        },
        {
          input: {
            meta: { messages: { unexpected: 'Unexpected 002.' } },
            ListenerCtors: [
              AlphaReportingListener,
              BetaReportingListener,
              GammaReportingListener,
            ],
          },
        },
      ]

      describe.each(cases)('meta.messages.unexpected: $input.meta.messages.unexpected', ({ input }) => {
        const selectorCases = [
          {
            selector: 'CallExpression',
            nodeCases: [
              {
                node: alphaNode,
                expected: {
                  node: alphaNode,
                  message: 'Reported by AlphaReportingListener.',
                },
              },
              {
                node: betaNode,
                expected: {
                  node: betaNode,
                  message: 'Reported by AlphaReportingListener.',
                },
              },
            ],
          },
          {
            selector: 'MemberExpression',
            nodeCases: [
              {
                node: alphaNode,
                expected: {
                  node: alphaNode,
                  message: 'Reported by BetaReportingListener.',
                },
              },
              {
                node: betaNode,
                expected: {
                  node: betaNode,
                  message: 'Reported by BetaReportingListener.',
                },
              },
            ],
          },
          {
            selector: 'ImportDeclaration',
            nodeCases: [
              {
                node: alphaNode,
                expected: {
                  node: alphaNode,
                  message: 'Reported by GammaReportingListener.',
                },
              },
              {
                node: betaNode,
                expected: {
                  node: betaNode,
                  message: 'Reported by GammaReportingListener.',
                },
              },
            ],
          },
        ]

        describe.each(selectorCases)('selector: $selector', ({ selector, nodeCases }) => {
          const builder = new ESLintRuleBuilder(input)

          test.each(nodeCases)('name: $node.name', ({ node, expected }) => {
            const reportSpy = jest.spyOn(stubContext, 'report')

            const envelope = {
              context: stubContext,
            }

            const received = builder.buildListenerLookup(envelope)

            received[selector](node)

            expect(reportSpy)
              .toHaveBeenCalledWith(expected)
            expect(reportSpy)
              .toHaveBeenCalledTimes(1)
          })
        })
      })
    })
  })
})
