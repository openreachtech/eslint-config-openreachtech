import ESLintPluginBuilder from '../../../lib/custom/ESLintPluginBuilder.js'

import ESLintRuleBuilder from '../../../lib/custom/ESLintRuleBuilder.js'

import BaseListener from '../../../lib/custom/listeners/BaseListener.js'

describe('ESLintPluginBuilder', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#pluginScope', () => {
        const cases = [
          { tally: '@alpha' },
          { tally: '@beta' },
        ]

        test.each(cases)('pluginScope: $tally', ({ tally }) => {
          const envelope = {
            pluginScope: tally,
            ruleManifestLookup: {},
          }
          const received = new ESLintPluginBuilder(envelope)

          expect(received)
            .toHaveProperty('pluginScope', tally)
        })
      })

      describe('#ruleManifestLookup', () => {
        /**
         * @type {Array<{
         *   tally: Record<string, ESLintType.RuleManifest>
         * }>}
         */
        const cases = [
          {
            tally: {
              'first/no-alpha': {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [],
              },
            },
          },
          {
            tally: {
              'second/no-beta': {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [],
              },
            },
          },
        ]

        test.each(cases)('ruleManifestLookup: $tally', ({ tally }) => {
          const envelope = {
            pluginScope: '@stub',
            ruleManifestLookup: tally,
          }
          const received = new ESLintPluginBuilder(envelope)

          expect(received)
            .toHaveProperty('ruleManifestLookup', tally)
        })
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      const AlphaESLintPluginBuilder = class extends ESLintPluginBuilder {}
      const BetaESLintPluginBuilder = class extends ESLintPluginBuilder {}

      const cases = [
        { tally: { PluginBuilderCtor: ESLintPluginBuilder } },
        { tally: { PluginBuilderCtor: AlphaESLintPluginBuilder } },
        { tally: { PluginBuilderCtor: BetaESLintPluginBuilder } },
      ]

      describe.each(cases)('PluginBuilderCtor: $tally.PluginBuilderCtor.name', ({ tally }) => {
        /**
         * @type {Array<{
         *   envelope: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         * }>}
         */
        const envelopeCases = [
          {
            envelope: {
              pluginScope: '@alpha',
              ruleManifestLookup: {
                'first/no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                },
              },
            },
          },
          {
            envelope: {
              pluginScope: '@beta',
              ruleManifestLookup: {
                'second/no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                },
              },
            },
          },
        ]

        test.each(envelopeCases)('pluginScope: $envelope.pluginScope', ({ envelope }) => {
          const received = tally.PluginBuilderCtor.create(envelope)

          expect(received)
            .toBeInstanceOf(tally.PluginBuilderCtor)
        })
      })
    })

    describe('should call constructor', () => {
      const AlphaListener = class extends BaseListener {}
      const BetaListener = class extends BaseListener {}
      const GammaListener = class extends BaseListener {}

      /**
       * @type {Array<{
       *   tally: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       * }>}
       */
      const cases = [
        {
          tally: {
            pluginScope: '@alpha',
            ruleManifestLookup: {
              'first/no-alpha': {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                  GammaListener,
                ],
              },
            },
          },
        },
        {
          tally: {
            pluginScope: '@beta',
            ruleManifestLookup: {
              'second/no-beta': {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [
                  BetaListener,
                  GammaListener,
                ],
              },
            },
          },
        },
      ]

      test.each(cases)('pluginScope: $tally.pluginScope', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(ESLintPluginBuilder)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('.get:RuleBuilderCtor', () => {
    describe('when called as is', () => {
      test('should be the builder of a rule', () => {
        const received = ESLintPluginBuilder.RuleBuilderCtor

        expect(received)
          .toBe(ESLintRuleBuilder) // same reference
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('.createRuleBuilder()', () => {
    const AlphaListener = class extends BaseListener {}
    const BetaListener = class extends BaseListener {}

    const AlphaESLintRuleBuilder = class extends ESLintRuleBuilder {}
    const BetaESLintRuleBuilder = class extends ESLintRuleBuilder {}

    describe('when .get:RuleBuilderCtor is not overridden', () => {
      describe('should return an instance of ESLintRuleBuilder', () => {
        const manifestCases = [
          {
            manifest: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              ListenerCtors: [
                AlphaListener,
                BetaListener,
              ],
            },
          },
          {
            manifest: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              ListenerCtors: [
                BetaListener,
              ],
            },
          },
        ]

        test.each(manifestCases)('manifest.meta.messages.unexpected: $manifest.meta.messages.unexpected', ({ manifest }) => {
          const envelope = {
            manifest,
          }

          const received = ESLintPluginBuilder.createRuleBuilder(envelope)

          expect(received)
            .toBeInstanceOf(ESLintRuleBuilder)
        })
      })

      describe('should call .create() of ESLintRuleBuilder', () => {
        const manifestCases = [
          {
            manifest: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              ListenerCtors: [
                AlphaListener,
                BetaListener,
              ],
            },
          },
          {
            manifest: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              ListenerCtors: [
                BetaListener,
              ],
            },
          },
        ]

        test.each(manifestCases)('manifest.meta.messages.unexpected: $manifest.meta.messages.unexpected', ({ manifest }) => {
          const createSpy = jest.spyOn(ESLintRuleBuilder, 'create')

          const envelope = {
            manifest,
          }

          ESLintPluginBuilder.createRuleBuilder(envelope)

          expect(createSpy)
            .toHaveBeenCalledWith(manifest)
        })
      })
    })

    describe('when .get:RuleBuilderCtor is overridden', () => {
      describe('should return an instance of RuleBuilderCtor', () => {
        const cases = [
          {
            override: { RuleBuilderCtor: AlphaESLintRuleBuilder },
            expected: AlphaESLintRuleBuilder,
          },
          {
            override: { RuleBuilderCtor: BetaESLintRuleBuilder },
            expected: BetaESLintRuleBuilder,
          },
        ]

        describe.each(cases)('RuleBuilderCtor: $override.RuleBuilderCtor.name', ({ override, expected }) => {
          const manifestCases = [
            {
              manifest: {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                ],
              },
            },
            {
              manifest: {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [
                  BetaListener,
                ],
              },
            },
          ]

          test.each(manifestCases)('manifest.meta.messages.unexpected: $manifest.meta.messages.unexpected', ({ manifest }) => {
            jest.spyOn(/** @type {{ RuleBuilderCtor: object }} */ (ESLintPluginBuilder), 'RuleBuilderCtor', 'get')
              .mockReturnValue(override.RuleBuilderCtor)

            const envelope = {
              manifest,
            }

            const received = ESLintPluginBuilder.createRuleBuilder(envelope)

            expect(received)
              .toBeInstanceOf(expected)
          })
        })
      })

      describe('should call .create() of RuleBuilderCtor', () => {
        const cases = [
          { override: { RuleBuilderCtor: AlphaESLintRuleBuilder } },
          { override: { RuleBuilderCtor: BetaESLintRuleBuilder } },
        ]

        describe.each(cases)('RuleBuilderCtor: $override.RuleBuilderCtor.name', ({ override }) => {
          const manifestCases = [
            {
              manifest: {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                ],
              },
            },
            {
              manifest: {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [
                  BetaListener,
                ],
              },
            },
          ]

          test.each(manifestCases)('manifest.meta.messages.unexpected: $manifest.meta.messages.unexpected', ({ manifest }) => {
            jest.spyOn(/** @type {{ RuleBuilderCtor: object }} */ (ESLintPluginBuilder), 'RuleBuilderCtor', 'get')
              .mockReturnValue(override.RuleBuilderCtor)

            const createSpy = jest.spyOn(override.RuleBuilderCtor, 'create')

            const envelope = {
              manifest,
            }

            ESLintPluginBuilder.createRuleBuilder(envelope)

            expect(createSpy)
              .toHaveBeenCalledWith(manifest)
          })
        })
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#get:Ctor', () => {
    describe('should be own constructor', () => {
      const AlphaESLintPluginBuilder = class extends ESLintPluginBuilder {}
      const BetaESLintPluginBuilder = class extends ESLintPluginBuilder {}

      const cases = [
        { tally: { PluginBuilderCtor: ESLintPluginBuilder } },
        { tally: { PluginBuilderCtor: AlphaESLintPluginBuilder } },
        { tally: { PluginBuilderCtor: BetaESLintPluginBuilder } },
      ]

      describe.each(cases)('PluginBuilderCtor: $tally.PluginBuilderCtor.name', ({ tally }) => {
        /**
         * @type {Array<{
         *   envelope: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         * }>}
         */
        const envelopeCases = [
          {
            envelope: {
              pluginScope: '@alpha',
              ruleManifestLookup: {
                'first/no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                },
              },
            },
          },
          {
            envelope: {
              pluginScope: '@beta',
              ruleManifestLookup: {
                'second/no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                },
              },
            },
          },
        ]

        test.each(envelopeCases)('pluginScope: $envelope.pluginScope', ({ envelope }) => {
          const builder = new tally.PluginBuilderCtor(envelope)

          const received = builder.Ctor

          expect(received)
            .toBe(tally.PluginBuilderCtor) // same reference
        })
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#buildConfig()', () => {
    describe('should be the combined config', () => {
      const alphaPluginLookup = {
        '@alpha/first': {
          rules: {},
        },
      }
      const betaPluginLookup = {
        '@beta/second': {
          rules: {},
        },
      }

      /** @type {ReturnType<ESLintPluginBuilder['buildRuleSeverityLookup']>} */
      const alphaRuleSeverityLookup = {
        '@alpha/first/no-alpha': ['error'],
      }

      /** @type {ReturnType<ESLintPluginBuilder['buildRuleSeverityLookup']>} */
      const betaRuleSeverityLookup = {
        '@beta/second/no-beta': ['error'],
      }

      /**
       * @type {Array<{
       *   override: {
       *     pluginLookup: Record<string, ESLintType.Plugin>
       *     ruleSeverityLookup: ReturnType<ESLintPluginBuilder['buildRuleSeverityLookup']>
       *   }
       *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       *   expected: {
       *     plugins: Record<string, ESLintType.Plugin>
       *     rules: ReturnType<ESLintPluginBuilder['buildRuleSeverityLookup']>
       *   }
       * }>}
       */
      const cases = [
        {
          override: {
            pluginLookup: alphaPluginLookup,
            ruleSeverityLookup: alphaRuleSeverityLookup,
          },
          input: {
            pluginScope: '@alpha',
            ruleManifestLookup: {
              'first/no-alpha': {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [],
              },
            },
          },
          expected: {
            plugins: alphaPluginLookup,
            rules: alphaRuleSeverityLookup,
          },
        },
        {
          override: {
            pluginLookup: betaPluginLookup,
            ruleSeverityLookup: betaRuleSeverityLookup,
          },
          input: {
            pluginScope: '@beta',
            ruleManifestLookup: {
              'second/no-beta': {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [],
              },
            },
          },
          expected: {
            plugins: betaPluginLookup,
            rules: betaRuleSeverityLookup,
          },
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ override, input, expected }) => {
        const builder = new ESLintPluginBuilder(input)

        jest.spyOn(builder, 'buildPluginLookup')
          .mockReturnValue(override.pluginLookup)
        jest.spyOn(builder, 'buildRuleSeverityLookup')
          .mockReturnValue(override.ruleSeverityLookup)

        const received = builder.buildConfig()

        expect(received)
          .toStrictEqual(expected)
      })
    })

    describe('should be the config of the manifests', () => {
      const alphaMeta = {
        messages: {
          unexpected: 'Unexpected 001.',
        },
      }
      const betaMeta = {
        messages: {
          unexpected: 'Unexpected 002.',
        },
      }
      const gammaMeta = {
        messages: {
          unexpected: 'Unexpected 003.',
        },
      }
      const deltaMeta = {
        messages: {
          unexpected: 'Unexpected 004.',
        },
      }
      const epsilonMeta = {
        messages: {
          unexpected: 'Unexpected 005.',
        },
      }

      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       *   expected: {
       *     plugins: Record<string, ESLintType.Plugin>
       *     rules: ReturnType<ESLintPluginBuilder['buildRuleSeverityLookup']>
       *   }
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            ruleManifestLookup: {
              'first/no-alpha': {
                meta: alphaMeta,
                ListenerCtors: [],
              },
              'first/no-beta': {
                meta: betaMeta,
                ListenerCtors: [],
                severity: 'warn',
              },
              'second/no-gamma': {
                meta: gammaMeta,
                ListenerCtors: [],
              },
            },
          },
          expected: {
            plugins: {
              '@alpha/first': {
                rules: {
                  'no-alpha': {
                    meta: alphaMeta,
                    create: expect.any(Function),
                  },
                  'no-beta': {
                    meta: betaMeta,
                    create: expect.any(Function),
                  },
                },
              },
              '@alpha/second': {
                rules: {
                  'no-gamma': {
                    meta: gammaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            rules: {
              '@alpha/first/no-alpha': ['error'],
              '@alpha/first/no-beta': ['warn'],
              '@alpha/second/no-gamma': ['error'],
            },
          },
        },
        {
          input: {
            pluginScope: '@beta',
            ruleManifestLookup: {
              'third/no-delta': {
                meta: deltaMeta,
                ListenerCtors: [],
              },
              'third/no-epsilon': {
                meta: epsilonMeta,
                ListenerCtors: [],
                severity: 'off',
              },
            },
          },
          expected: {
            plugins: {
              '@beta/third': {
                rules: {
                  'no-delta': {
                    meta: deltaMeta,
                    create: expect.any(Function),
                  },
                  'no-epsilon': {
                    meta: epsilonMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            rules: {
              '@beta/third/no-delta': ['error'],
              '@beta/third/no-epsilon': ['off'],
            },
          },
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const builder = new ESLintPluginBuilder(input)

        const received = builder.buildConfig()

        expect(received)
          .toStrictEqual(expected)
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#buildPluginLookup()', () => {
    describe('should be the plugin lookup', () => {
      const alphaMeta = {
        messages: {
          unexpected: 'Unexpected 001.',
        },
      }
      const betaMeta = {
        messages: {
          unexpected: 'Unexpected 002.',
        },
      }
      const gammaMeta = {
        messages: {
          unexpected: 'Unexpected 003.',
        },
      }
      const deltaMeta = {
        messages: {
          unexpected: 'Unexpected 004.',
        },
      }
      const epsilonMeta = {
        messages: {
          unexpected: 'Unexpected 005.',
        },
      }
      const zetaMeta = {
        messages: {
          unexpected: 'Unexpected 006.',
        },
      }
      const etaMeta = {
        messages: {
          unexpected: 'Unexpected 007.',
        },
      }
      const thetaMeta = {
        messages: {
          unexpected: 'Unexpected 008.',
        },
      }

      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       *   expected: Record<string, ESLintType.Plugin>
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            ruleManifestLookup: {
              'first/no-alpha': {
                meta: alphaMeta,
                ListenerCtors: [],
              },
              'first/no-beta': {
                meta: betaMeta,
                ListenerCtors: [],
              },
              'second/no-gamma': {
                meta: gammaMeta,
                ListenerCtors: [],
              },
            },
          },
          expected: {
            '@alpha/first': {
              rules: {
                'no-alpha': {
                  meta: alphaMeta,
                  create: expect.any(Function),
                },
                'no-beta': {
                  meta: betaMeta,
                  create: expect.any(Function),
                },
              },
            },
            '@alpha/second': {
              rules: {
                'no-gamma': {
                  meta: gammaMeta,
                  create: expect.any(Function),
                },
              },
            },
          },
        },
        {
          input: {
            pluginScope: '@beta',
            ruleManifestLookup: {
              'third/no-delta': {
                meta: deltaMeta,
                ListenerCtors: [],
              },
              'fourth/no-epsilon': {
                meta: epsilonMeta,
                ListenerCtors: [],
              },
              'third/no-zeta': {
                meta: zetaMeta,
                ListenerCtors: [],
              },
              'fourth/no-eta': {
                meta: etaMeta,
                ListenerCtors: [],
              },
            },
          },
          expected: {
            '@beta/third': {
              rules: {
                'no-delta': {
                  meta: deltaMeta,
                  create: expect.any(Function),
                },
                'no-zeta': {
                  meta: zetaMeta,
                  create: expect.any(Function),
                },
              },
            },
            '@beta/fourth': {
              rules: {
                'no-epsilon': {
                  meta: epsilonMeta,
                  create: expect.any(Function),
                },
                'no-eta': {
                  meta: etaMeta,
                  create: expect.any(Function),
                },
              },
            },
          },
        },
        {
          input: {
            pluginScope: '@gamma',
            ruleManifestLookup: {
              'fifth/no-theta': {
                meta: thetaMeta,
                ListenerCtors: [],
              },
            },
          },
          expected: {
            '@gamma/fifth': {
              rules: {
                'no-theta': {
                  meta: thetaMeta,
                  create: expect.any(Function),
                },
              },
            },
          },
        },
        {
          input: {
            pluginScope: '@delta',
            ruleManifestLookup: {},
          },
          expected: {},
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const builder = new ESLintPluginBuilder(input)

        const received = builder.buildPluginLookup()

        expect(received)
          .toStrictEqual(expected)
      })
    })

    describe('should call #buildPlugin()', () => {
      describe('with one category', () => {
        /**
         * @type {Array<{
         *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         *   expected: Parameters<ESLintPluginBuilder['buildPlugin']>[0]
         * }>}
         */
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              ruleManifestLookup: {
                'first/no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                },
                'first/no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: { category: 'first' },
          },
          {
            input: {
              pluginScope: '@beta',
              ruleManifestLookup: {
                'second/no-gamma': {
                  meta: { messages: { unexpected: 'Unexpected 003.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: { category: 'second' },
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const buildPluginSpy = jest.spyOn(builder, 'buildPlugin')

          builder.buildPluginLookup()

          expect(buildPluginSpy)
            .toHaveBeenCalledWith(expected)
          expect(buildPluginSpy)
            .toHaveBeenCalledTimes(1)
        })
      })

      describe('with two categories', () => {
        /**
         * @type {Array<{
         *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         *   expected: {
         *     first: Parameters<ESLintPluginBuilder['buildPlugin']>[0]
         *     second: Parameters<ESLintPluginBuilder['buildPlugin']>[0]
         *   }
         * }>}
         */
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              ruleManifestLookup: {
                'first/no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                },
                'second/no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: {
              first: {
                category: 'first',
              },
              second: {
                category: 'second',
              },
            },
          },
          {
            input: {
              pluginScope: '@beta',
              ruleManifestLookup: {
                'third/no-gamma': {
                  meta: { messages: { unexpected: 'Unexpected 003.' } },
                  ListenerCtors: [],
                },
                'first/no-delta': {
                  meta: { messages: { unexpected: 'Unexpected 004.' } },
                  ListenerCtors: [],
                },
                'third/no-epsilon': {
                  meta: { messages: { unexpected: 'Unexpected 005.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: {
              first: {
                category: 'third',
              },
              second: {
                category: 'first',
              },
            },
          },
          {
            input: {
              pluginScope: '@gamma',
              ruleManifestLookup: {
                'fourth/no-zeta': {
                  meta: { messages: { unexpected: 'Unexpected 006.' } },
                  ListenerCtors: [],
                },
                'fifth/no-eta': {
                  meta: { messages: { unexpected: 'Unexpected 007.' } },
                  ListenerCtors: [],
                },
                'fourth/no-theta': {
                  meta: { messages: { unexpected: 'Unexpected 008.' } },
                  ListenerCtors: [],
                },
                'fifth/no-iota': {
                  meta: { messages: { unexpected: 'Unexpected 009.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: {
              first: {
                category: 'fourth',
              },
              second: {
                category: 'fifth',
              },
            },
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const buildPluginSpy = jest.spyOn(builder, 'buildPlugin')

          builder.buildPluginLookup()

          expect(buildPluginSpy)
            .toHaveBeenNthCalledWith(1, expected.first)
          expect(buildPluginSpy)
            .toHaveBeenNthCalledWith(2, expected.second)
          expect(buildPluginSpy)
            .toHaveBeenCalledTimes(2)
        })
      })

      describe('with no category', () => {
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              ruleManifestLookup: {},
            },
          },
          {
            input: {
              pluginScope: '@beta',
              ruleManifestLookup: {},
            },
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input }) => {
          const builder = new ESLintPluginBuilder(input)

          const buildPluginSpy = jest.spyOn(builder, 'buildPlugin')

          builder.buildPluginLookup()

          expect(buildPluginSpy)
            .not
            .toHaveBeenCalled()
        })
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#extractCategories()', () => {
    describe('should be unique categories', () => {
      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       *   expected: Array<string>
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            ruleManifestLookup: {
              'first/no-alpha': {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [],
              },
              'first/no-beta': {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [],
              },
              'second/no-gamma': {
                meta: { messages: { unexpected: 'Unexpected 003.' } },
                ListenerCtors: [],
              },
            },
          },
          expected: [
            'first',
            'second',
          ],
        },
        {
          input: {
            pluginScope: '@beta',
            ruleManifestLookup: {
              'third/no-delta': {
                meta: { messages: { unexpected: 'Unexpected 004.' } },
                ListenerCtors: [],
              },
              'fourth/no-epsilon': {
                meta: { messages: { unexpected: 'Unexpected 005.' } },
                ListenerCtors: [],
              },
              'third/no-zeta': {
                meta: { messages: { unexpected: 'Unexpected 006.' } },
                ListenerCtors: [],
              },
              'fifth/no-eta': {
                meta: { messages: { unexpected: 'Unexpected 007.' } },
                ListenerCtors: [],
              },
              'fourth/no-theta': {
                meta: { messages: { unexpected: 'Unexpected 008.' } },
                ListenerCtors: [],
              },
            },
          },
          expected: [
            'third',
            'fourth',
            'fifth',
          ],
        },
        {
          input: {
            pluginScope: '@gamma',
            ruleManifestLookup: {
              'sixth/no-iota': {
                meta: { messages: { unexpected: 'Unexpected 009.' } },
                ListenerCtors: [],
              },
            },
          },
          expected: [
            'sixth',
          ],
        },
        {
          input: {
            pluginScope: '@delta',
            ruleManifestLookup: {},
          },
          expected: [],
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const builder = new ESLintPluginBuilder(input)

        const received = builder.extractCategories()

        expect(received)
          .toStrictEqual(expected)
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#buildPlugin()', () => {
    describe('should be the plugin', () => {
      const alphaMeta = {
        messages: {
          unexpected: 'Unexpected 001.',
        },
      }
      const betaMeta = {
        messages: {
          unexpected: 'Unexpected 002.',
        },
      }
      const gammaMeta = {
        messages: {
          unexpected: 'Unexpected 003.',
        },
      }
      const deltaMeta = {
        messages: {
          unexpected: 'Unexpected 004.',
        },
      }
      const epsilonMeta = {
        messages: {
          unexpected: 'Unexpected 005.',
        },
      }
      const zetaMeta = {
        messages: {
          unexpected: 'Unexpected 006.',
        },
      }
      const etaMeta = {
        messages: {
          unexpected: 'Unexpected 007.',
        },
      }

      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       *   categoryCases: Array<{
       *     category: Parameters<ESLintPluginBuilder['buildPlugin']>[0]['category']
       *     expected: ESLintType.Plugin
       *   }>
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            ruleManifestLookup: {
              'first/no-alpha': {
                meta: alphaMeta,
                ListenerCtors: [],
              },
              'second/no-beta': {
                meta: betaMeta,
                ListenerCtors: [],
              },
              'first/no-gamma': {
                meta: gammaMeta,
                ListenerCtors: [],
              },
              'third/no-delta': {
                meta: deltaMeta,
                ListenerCtors: [],
              },
              'first-extra/no-eta': {
                meta: etaMeta,
                ListenerCtors: [],
              },
            },
          },
          categoryCases: [
            {
              category: 'first',
              expected: {
                rules: {
                  'no-alpha': {
                    meta: alphaMeta,
                    create: expect.any(Function),
                  },
                  'no-gamma': {
                    meta: gammaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            {
              category: 'second',
              expected: {
                rules: {
                  'no-beta': {
                    meta: betaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            {
              category: 'third',
              expected: {
                rules: {
                  'no-delta': {
                    meta: deltaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            {
              category: 'first-extra',
              expected: {
                rules: {
                  'no-eta': {
                    meta: etaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            {
              category: 'fourth',
              expected: {
                rules: {},
              },
            },
          ],
        },
        {
          input: {
            pluginScope: '@beta',
            ruleManifestLookup: {
              'first/no-epsilon': {
                meta: epsilonMeta,
                ListenerCtors: [],
              },
              'second/no-zeta': {
                meta: zetaMeta,
                ListenerCtors: [],
              },
            },
          },
          categoryCases: [
            {
              category: 'first',
              expected: {
                rules: {
                  'no-epsilon': {
                    meta: epsilonMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            {
              category: 'second',
              expected: {
                rules: {
                  'no-zeta': {
                    meta: zetaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            {
              category: 'third',
              expected: {
                rules: {},
              },
            },
          ],
        },
      ]

      describe.each(cases)('pluginScope: $input.pluginScope', ({ input, categoryCases }) => {
        test.each(categoryCases)('category: $category', ({ category, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const envelope = {
            category,
          }

          const received = builder.buildPlugin(envelope)

          expect(received)
            .toStrictEqual(expected)
        })
      })
    })

    describe('should call .createRuleBuilder()', () => {
      const AlphaESLintPluginBuilder = class extends ESLintPluginBuilder {}
      const BetaESLintPluginBuilder = class extends ESLintPluginBuilder {}

      const alphaManifest = {
        meta: { messages: { unexpected: 'Unexpected 001.' } },
        ListenerCtors: [],
      }

      const betaManifest = {
        meta: { messages: { unexpected: 'Unexpected 002.' } },
        ListenerCtors: [],
      }

      const gammaManifest = {
        meta: { messages: { unexpected: 'Unexpected 003.' } },
        ListenerCtors: [],
      }

      const deltaManifest = {
        meta: { messages: { unexpected: 'Unexpected 004.' } },
        ListenerCtors: [],
      }

      const cases = [
        { input: { PluginBuilderCtor: ESLintPluginBuilder } },
        { input: { PluginBuilderCtor: AlphaESLintPluginBuilder } },
        { input: { PluginBuilderCtor: BetaESLintPluginBuilder } },
      ]

      describe.each(cases)('PluginBuilderCtor: $input.PluginBuilderCtor.name', ({ input }) => {
        /**
         * @type {Array<{
         *   CtorEnvelope: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         *   categoryCases: Array<{
         *     category: Parameters<ESLintPluginBuilder['buildPlugin']>[0]['category']
         *     expected: {
         *       manifest: ESLintType.RuleManifest
         *     }
         *   }>
         * }>}
         */
        const CtorEnvelopeCases = [
          {
            CtorEnvelope: {
              pluginScope: '@alpha',
              ruleManifestLookup: {
                'first/no-alpha': alphaManifest,
                'second/no-beta': betaManifest,
              },
            },
            categoryCases: [
              {
                category: 'first',
                expected: { manifest: alphaManifest },
              },
              {
                category: 'second',
                expected: { manifest: betaManifest },
              },
            ],
          },
          {
            CtorEnvelope: {
              pluginScope: '@beta',
              ruleManifestLookup: {
                'first/no-gamma': gammaManifest,
                'second/no-delta': deltaManifest,
              },
            },
            categoryCases: [
              {
                category: 'first',
                expected: { manifest: gammaManifest },
              },
              {
                category: 'second',
                expected: { manifest: deltaManifest },
              },
            ],
          },
        ]

        describe.each(CtorEnvelopeCases)('pluginScope: $CtorEnvelope.pluginScope', ({ CtorEnvelope, categoryCases }) => {
          test.each(categoryCases)('category: $category', ({ category, expected }) => {
            const createRuleBuilderSpy = jest.spyOn(input.PluginBuilderCtor, 'createRuleBuilder')

            const builder = new input.PluginBuilderCtor(CtorEnvelope)

            const envelope = {
              category,
            }

            builder.buildPlugin(envelope)

            expect(createRuleBuilderSpy)
              .toHaveBeenCalledWith(expected)
            expect(createRuleBuilderSpy)
              .toHaveBeenCalledTimes(1)
          })
        })
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#buildRuleSeverityLookup()', () => {
    describe('when manifest.severity is omitted', () => {
      describe('should be [error]', () => {
        /**
         * @type {Array<{
         *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         *   expected: ReturnType<ESLintPluginBuilder['buildRuleSeverityLookup']>
         * }>}
         */
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              ruleManifestLookup: {
                'first/no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                },
                'first/no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                },
                'second/no-gamma': {
                  meta: { messages: { unexpected: 'Unexpected 003.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: {
              '@alpha/first/no-alpha': ['error'],
              '@alpha/first/no-beta': ['error'],
              '@alpha/second/no-gamma': ['error'],
            },
          },
          {
            input: {
              pluginScope: '@beta',
              ruleManifestLookup: {
                'third/no-delta': {
                  meta: { messages: { unexpected: 'Unexpected 004.' } },
                  ListenerCtors: [],
                },
                'third/no-epsilon': {
                  meta: { messages: { unexpected: 'Unexpected 005.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: {
              '@beta/third/no-delta': ['error'],
              '@beta/third/no-epsilon': ['error'],
            },
          },
          {
            input: {
              pluginScope: '@gamma',
              ruleManifestLookup: {
                'fourth/no-zeta': {
                  meta: { messages: { unexpected: 'Unexpected 006.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: {
              '@gamma/fourth/no-zeta': ['error'],
            },
          },
          {
            input: {
              pluginScope: '@delta',
              ruleManifestLookup: {},
            },
            expected: {},
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const received = builder.buildRuleSeverityLookup()

          expect(received)
            .toStrictEqual(expected)
        })
      })
    })

    describe('when manifest.severity is given', () => {
      describe('should be [severity]', () => {
        /**
         * @type {Array<{
         *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         *   expected: ReturnType<ESLintPluginBuilder['buildRuleSeverityLookup']>
         * }>}
         */
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              ruleManifestLookup: {
                'first/no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                  severity: 'warn',
                },
                'first/no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                  severity: 'off',
                },
                'second/no-gamma': {
                  meta: { messages: { unexpected: 'Unexpected 003.' } },
                  ListenerCtors: [],
                  severity: 'error',
                },
              },
            },
            expected: {
              '@alpha/first/no-alpha': ['warn'],
              '@alpha/first/no-beta': ['off'],
              '@alpha/second/no-gamma': ['error'],
            },
          },
          {
            input: {
              pluginScope: '@beta',
              ruleManifestLookup: {
                'third/no-delta': {
                  meta: { messages: { unexpected: 'Unexpected 004.' } },
                  ListenerCtors: [],
                  severity: 'warn',
                },
                'third/no-epsilon': {
                  meta: { messages: { unexpected: 'Unexpected 005.' } },
                  ListenerCtors: [],
                },
              },
            },
            expected: {
              '@beta/third/no-delta': ['warn'],
              '@beta/third/no-epsilon': ['error'],
            },
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const received = builder.buildRuleSeverityLookup()

          expect(received)
            .toStrictEqual(expected)
        })
      })
    })
  })
})
