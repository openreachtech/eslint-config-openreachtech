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
            category: null,
            ruleManifestLookup: {},
          }
          const received = new ESLintPluginBuilder(envelope)

          expect(received)
            .toHaveProperty('pluginScope', tally)
        })
      })

      describe('#category', () => {
        const cases = [
          { tally: 'first' },
          { tally: 'second' },
          { tally: null },
        ]

        test.each(cases)('category: $tally', ({ tally }) => {
          const envelope = {
            pluginScope: '@stub',
            category: tally,
            ruleManifestLookup: {},
          }
          const received = new ESLintPluginBuilder(envelope)

          expect(received)
            .toHaveProperty('category', tally)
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
              'no-alpha': {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [],
              },
            },
          },
          {
            tally: {
              'no-beta': {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [],
              },
            },
          },
        ]

        test.each(cases)('ruleManifestLookup: $tally', ({ tally }) => {
          const envelope = {
            pluginScope: '@stub',
            category: null,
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
              category: null,
              ruleManifestLookup: {
                'no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                },
              },
            },
          },
          {
            envelope: {
              pluginScope: '@beta',
              category: null,
              ruleManifestLookup: {
                'no-beta': {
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
            category: 'first',
            ruleManifestLookup: {
              'no-alpha': {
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
            category: null,
            ruleManifestLookup: {
              'no-beta': {
                meta: { messages: { unexpected: 'Unexpected 002.' } },
                ListenerCtors: [
                  BetaListener,
                  GammaListener,
                ],
              },
            },
          },
        },
        {
          tally: {
            pluginScope: '@gamma',
            category: 'second',
            ruleManifestLookup: {
              'no-gamma': {
                meta: { messages: { unexpected: 'Unexpected 003.' } },
                ListenerCtors: [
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

    describe('should fill default category', () => {
      /**
       * @type {Array<{
       *   input: Parameters<typeof ESLintPluginBuilder.create>[0]
       *   expected: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            ruleManifestLookup: {},
          },
          expected: {
            pluginScope: '@alpha',
            category: null,
            ruleManifestLookup: {},
          },
        },
        {
          input: {
            pluginScope: '@beta',
            ruleManifestLookup: {
              'no-alpha': {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [],
              },
            },
          },
          expected: {
            pluginScope: '@beta',
            category: null,
            ruleManifestLookup: {
              'no-alpha': {
                meta: { messages: { unexpected: 'Unexpected 001.' } },
                ListenerCtors: [],
              },
            },
          },
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const SpyClass = constructorSpy.spyOn(ESLintPluginBuilder)

        SpyClass.create(input)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(expected)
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

    describe('when .get:RuleBuilderCtor is not overridden', () => {
      describe('should return an instance of ESLintRuleBuilder', () => {
        const cases = [
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 001.' } },
              ListenerCtors: [
                AlphaListener,
                BetaListener,
              ],
            },
          },
          {
            input: {
              meta: { messages: { unexpected: 'Unexpected 002.' } },
              ListenerCtors: [
                BetaListener,
              ],
            },
          },
        ]

        test.each(cases)('meta.messages.unexpected: $input.meta.messages.unexpected', ({ input }) => {
          const received = ESLintPluginBuilder.createRuleBuilder(input)

          expect(received)
            .toBeInstanceOf(ESLintRuleBuilder)
        })
      })

      describe('should call ESLintRuleBuilder.create()', () => {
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

        /**
         * @type {Array<{
         *   input: ESLintType.RuleManifest
         *   expected: Pick<ESLintType.RuleManifest, 'meta' | 'ListenerCtors'>
         * }>}
         */
        const cases = [
          {
            input: {
              meta: alphaMeta,
              ListenerCtors: [
                AlphaListener,
                BetaListener,
              ],
              severity: 'warn',
              defaultOptions: [
                'always',
              ],
            },
            expected: {
              meta: alphaMeta,
              ListenerCtors: [
                AlphaListener,
                BetaListener,
              ],
            },
          },
          {
            input: {
              meta: betaMeta,
              ListenerCtors: [
                BetaListener,
              ],
            },
            expected: {
              meta: betaMeta,
              ListenerCtors: [
                BetaListener,
              ],
            },
          },
        ]

        test.each(cases)('meta.messages.unexpected: $input.meta.messages.unexpected', ({ input, expected }) => {
          const createSpy = jest.spyOn(ESLintRuleBuilder, 'create')

          ESLintPluginBuilder.createRuleBuilder(input)

          expect(createSpy)
            .toHaveBeenCalledWith(expected)
        })
      })
    })

    describe('when .get:RuleBuilderCtor is overridden', () => {
      const AlphaESLintRuleBuilder = class extends ESLintRuleBuilder {}
      const BetaESLintRuleBuilder = class extends ESLintRuleBuilder {}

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

            const received = ESLintPluginBuilder.createRuleBuilder(manifest)

            expect(received)
              .toBeInstanceOf(expected)
          })
        })
      })

      describe('should call RuleBuilderCtor.create()', () => {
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

        const cases = [
          { override: { RuleBuilderCtor: AlphaESLintRuleBuilder } },
          { override: { RuleBuilderCtor: BetaESLintRuleBuilder } },
        ]

        describe.each(cases)('RuleBuilderCtor: $override.RuleBuilderCtor.name', ({ override }) => {
          /**
           * @type {Array<{
           *   manifest: ESLintType.RuleManifest
           *   expected: Pick<ESLintType.RuleManifest, 'meta' | 'ListenerCtors'>
           * }>}
           */
          const manifestCases = [
            {
              manifest: {
                meta: alphaMeta,
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                ],
                severity: 'warn',
                defaultOptions: [
                  'always',
                ],
              },
              expected: {
                meta: alphaMeta,
                ListenerCtors: [
                  AlphaListener,
                  BetaListener,
                ],
              },
            },
            {
              manifest: {
                meta: betaMeta,
                ListenerCtors: [
                  BetaListener,
                ],
              },
              expected: {
                meta: betaMeta,
                ListenerCtors: [
                  BetaListener,
                ],
              },
            },
          ]

          test.each(manifestCases)('manifest.meta.messages.unexpected: $manifest.meta.messages.unexpected', ({ manifest, expected }) => {
            jest.spyOn(/** @type {{ RuleBuilderCtor: object }} */ (ESLintPluginBuilder), 'RuleBuilderCtor', 'get')
              .mockReturnValue(override.RuleBuilderCtor)

            const createSpy = jest.spyOn(override.RuleBuilderCtor, 'create')

            ESLintPluginBuilder.createRuleBuilder(manifest)

            expect(createSpy)
              .toHaveBeenCalledWith(expected)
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
              category: null,
              ruleManifestLookup: {
                'no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                },
              },
            },
          },
          {
            envelope: {
              pluginScope: '@beta',
              category: null,
              ruleManifestLookup: {
                'no-beta': {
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
    describe('should be the config of the category', () => {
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

      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       *   expected: {
       *     plugins: Record<string, ESLintType.Plugin>
       *     rules: ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>
       *   }
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            category: 'first',
            ruleManifestLookup: {
              'no-alpha': {
                meta: alphaMeta,
                ListenerCtors: [],
                severity: 'warn',
              },
              'no-gamma': {
                meta: gammaMeta,
                ListenerCtors: [],
                // severity: undefined,
                defaultOptions: [
                  'always',
                ],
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
                  'no-gamma': {
                    meta: gammaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            rules: {
              '@alpha/first/no-alpha': [
                'warn',
              ],
              '@alpha/first/no-gamma': [
                'error',
                'always',
              ],
            },
          },
        },
        {
          input: {
            pluginScope: '@beta',
            category: null,
            ruleManifestLookup: {
              'no-delta': {
                meta: deltaMeta,
                ListenerCtors: [],
                severity: 'off',
              },
              'no-epsilon': {
                meta: betaMeta,
                ListenerCtors: [],
                // severity: undefined,
                defaultOptions: [
                  { max: 1 },
                ],
              },
            },
          },
          expected: {
            plugins: {
              '@beta': {
                rules: {
                  'no-delta': {
                    meta: deltaMeta,
                    create: expect.any(Function),
                  },
                  'no-epsilon': {
                    meta: betaMeta,
                    create: expect.any(Function),
                  },
                },
              },
            },
            rules: {
              '@beta/no-delta': [
                'off',
              ],
              '@beta/no-epsilon': [
                'error',
                { max: 1 },
              ],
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

    describe('should confirm branch coverage', () => {
      const alphaPluginLookup = {
        '@alpha/first': {
          rules: {},
        },
      }
      const betaPluginLookup = {
        '@beta': {
          rules: {},
        },
      }

      /** @type {ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>} */
      const alphaRuleConfigLookup = {
        '@alpha/first/no-alpha': [
          'error',
        ],
      }

      /** @type {ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>} */
      const betaRuleConfigLookup = {
        '@beta/no-beta': [
          'error',
        ],
      }

      /**
       * @type {Array<{
       *   override: {
       *     pluginLookup: Record<string, ESLintType.Plugin>
       *     ruleConfigLookup: ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>
       *   }
       *   expected: {
       *     plugins: Record<string, ESLintType.Plugin>
       *     rules: ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>
       *   }
       * }>}
       */
      const cases = [
        {
          override: {
            pluginLookup: alphaPluginLookup,
            ruleConfigLookup: alphaRuleConfigLookup,
          },
          expected: {
            plugins: alphaPluginLookup,
            rules: alphaRuleConfigLookup,
          },
        },
        {
          override: {
            pluginLookup: betaPluginLookup,
            ruleConfigLookup: betaRuleConfigLookup,
          },
          expected: {
            plugins: betaPluginLookup,
            rules: betaRuleConfigLookup,
          },
        },
      ]

      test.each(cases)('plugins: $expected.plugins', ({ override, expected }) => {
        const builder = new ESLintPluginBuilder({
          pluginScope: '@stub', // Neutral value. The lookups are stubbed
          category: null, // Neutral value. The lookups are stubbed
          ruleManifestLookup: {}, // Neutral value. The lookups are stubbed
        })

        jest.spyOn(builder, 'buildPluginLookup')
          .mockReturnValue(override.pluginLookup)
        jest.spyOn(builder, 'buildRuleConfigLookup')
          .mockReturnValue(override.ruleConfigLookup)

        const received = builder.buildConfig()

        expect(received)
          .toStrictEqual(expected)
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#buildPluginLookup()', () => {
    describe('should be the plugin lookup of the category', () => {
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
            category: 'first/sub',
            ruleManifestLookup: {
              'no-alpha': {
                meta: alphaMeta,
                ListenerCtors: [],
              },
              'no-beta': {
                meta: betaMeta,
                ListenerCtors: [],
              },
            },
          },
          expected: {
            '@alpha/first/sub': {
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
          },
        },
        {
          input: {
            pluginScope: '@beta',
            category: null,
            ruleManifestLookup: {
              'no-beta': {
                meta: betaMeta,
                ListenerCtors: [],
              },
            },
          },
          expected: {
            '@beta': {
              rules: {
                'no-beta': {
                  meta: betaMeta,
                  create: expect.any(Function),
                },
              },
            },
          },
        },
        {
          input: {
            pluginScope: '@gamma',
            category: 'third',
            ruleManifestLookup: {},
          },
          expected: {
            '@gamma/third': {
              rules: {},
            },
          },
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const builder = new ESLintPluginBuilder(input)

        const received = builder.buildPluginLookup()

        expect(received)
          .toStrictEqual(expected)
      })
    })

    describe('should confirm branch coverage', () => {
      const alphaPlugin = {
        rules: {},
      }
      const betaPlugin = {
        rules: {
          'no-alpha': {
            meta: { messages: { unexpected: 'Unexpected 001.' } },
            create: () => ({}),
          },
        },
      }

      /**
       * @type {Array<{
       *   override: {
       *     pluginKey: string
       *     plugin: ESLintType.Plugin
       *   }
       *   expected: Record<string, ESLintType.Plugin>
       * }>}
       */
      const cases = [
        {
          override: {
            pluginKey: '@alpha/first',
            plugin: alphaPlugin,
          },
          expected: {
            '@alpha/first': alphaPlugin,
          },
        },
        {
          override: {
            pluginKey: '@beta',
            plugin: betaPlugin,
          },
          expected: {
            '@beta': betaPlugin,
          },
        },
      ]

      test.each(cases)('pluginKey: $override.pluginKey', ({ override, expected }) => {
        const builder = new ESLintPluginBuilder({
          pluginScope: '@stub', // Neutral value. The key and the plugin are stubbed
          category: null, // Neutral value. The key and the plugin are stubbed
          ruleManifestLookup: {}, // Neutral value. The key and the plugin are stubbed
        })

        jest.spyOn(builder, 'generatePluginKey')
          .mockReturnValue(override.pluginKey)
        jest.spyOn(builder, 'buildPlugin')
          .mockReturnValue(override.plugin)

        const received = builder.buildPluginLookup()

        expect(received)
          .toStrictEqual(expected)
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#generatePluginKey()', () => {
    describe('when category is given', () => {
      /**
       * @type {Array<{
       *   input: Pick<ConstructorParameters<typeof ESLintPluginBuilder>[0], 'pluginScope' | 'category'>
       *   expected: string
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            category: 'first',
          },
          expected: '@alpha/first',
        },
        {
          input: {
            pluginScope: '@beta',
            category: 'second',
          },
          expected: '@beta/second',
        },
        {
          input: {
            pluginScope: '@gamma',
            category: 'third/sub',
          },
          expected: '@gamma/third/sub',
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const envelope = {
          pluginScope: input.pluginScope,
          category: input.category,
          ruleManifestLookup: {}, // Neutral value. Only the key is built
        }
        const builder = new ESLintPluginBuilder(envelope)

        const received = builder.generatePluginKey()

        expect(received)
          .toBe(expected)
      })
    })

    describe('when category is null', () => {
      /**
       * @type {Array<{
       *   input: Pick<ConstructorParameters<typeof ESLintPluginBuilder>[0], 'pluginScope'>
       *   expected: string
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
          },
          expected: '@alpha',
        },
        {
          input: {
            pluginScope: '@beta',
          },
          expected: '@beta',
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const envelope = {
          pluginScope: input.pluginScope,
          category: null,
          ruleManifestLookup: {}, // Neutral value. Only the key is built
        }
        const builder = new ESLintPluginBuilder(envelope)

        const received = builder.generatePluginKey()

        expect(received)
          .toBe(expected)
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#buildPlugin()', () => {
    describe('should be the plugin of the lookup', () => {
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

      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
       *   expected: ESLintType.Plugin
       * }>}
       */
      const cases = [
        {
          input: {
            pluginScope: '@alpha',
            category: 'first',
            ruleManifestLookup: {
              'no-alpha': {
                meta: alphaMeta,
                ListenerCtors: [],
              },
              'no-gamma': {
                meta: gammaMeta,
                ListenerCtors: [],
              },
            },
          },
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
          input: {
            pluginScope: '@beta',
            category: 'second',
            ruleManifestLookup: {
              'no-beta': {
                meta: betaMeta,
                ListenerCtors: [],
              },
            },
          },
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
          input: {
            pluginScope: '@gamma',
            category: 'third',
            ruleManifestLookup: {},
          },
          expected: {
            rules: {},
          },
        },
        {
          input: {
            pluginScope: '@delta',
            category: null,
            ruleManifestLookup: {
              'no-delta': {
                meta: deltaMeta,
                ListenerCtors: [],
              },
            },
          },
          expected: {
            rules: {
              'no-delta': {
                meta: deltaMeta,
                create: expect.any(Function),
              },
            },
          },
        },
      ]

      test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
        const builder = new ESLintPluginBuilder(input)

        const received = builder.buildPlugin()

        expect(received)
          .toStrictEqual(expected)
      })
    })
  })
})

describe('ESLintPluginBuilder', () => {
  describe('#buildRuleConfigLookup()', () => {
    describe('when manifest.severity is omitted', () => {
      describe('should be [error]', () => {
        /**
         * @type {Array<{
         *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         *   expected: ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>
         * }>}
         */
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              category: 'first/sub',
              ruleManifestLookup: {
                'no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                  // severity: undefined,
                },
                'no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                  // severity: undefined,
                },
              },
            },
            expected: {
              '@alpha/first/sub/no-alpha': [
                'error',
              ],
              '@alpha/first/sub/no-beta': [
                'error',
              ],
            },
          },
          {
            input: {
              pluginScope: '@beta',
              category: 'second',
              ruleManifestLookup: {
                'no-gamma': {
                  meta: { messages: { unexpected: 'Unexpected 003.' } },
                  ListenerCtors: [],
                  // severity: undefined,
                },
              },
            },
            expected: {
              '@beta/second/no-gamma': [
                'error',
              ],
            },
          },
          {
            input: {
              pluginScope: '@gamma',
              category: 'third',
              ruleManifestLookup: {},
            },
            expected: {},
          },
          {
            input: {
              pluginScope: '@delta',
              category: null,
              ruleManifestLookup: {
                'no-delta': {
                  meta: { messages: { unexpected: 'Unexpected 004.' } },
                  ListenerCtors: [],
                  // severity: undefined,
                },
                'no-epsilon': {
                  meta: { messages: { unexpected: 'Unexpected 005.' } },
                  ListenerCtors: [],
                  // severity: undefined,
                },
              },
            },
            expected: {
              '@delta/no-delta': [
                'error',
              ],
              '@delta/no-epsilon': [
                'error',
              ],
            },
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const received = builder.buildRuleConfigLookup()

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
         *   expected: ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>
         * }>}
         */
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              category: 'first',
              ruleManifestLookup: {
                'no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                  severity: 'warn',
                },
                'no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                  severity: 'off',
                },
              },
            },
            expected: {
              '@alpha/first/no-alpha': [
                'warn',
              ],
              '@alpha/first/no-beta': [
                'off',
              ],
            },
          },
          {
            input: {
              pluginScope: '@beta',
              category: null,
              ruleManifestLookup: {
                'no-gamma': {
                  meta: { messages: { unexpected: 'Unexpected 003.' } },
                  ListenerCtors: [],
                  severity: 'warn',
                },
                'no-delta': {
                  meta: { messages: { unexpected: 'Unexpected 004.' } },
                  ListenerCtors: [],
                  severity: 'error',
                },
              },
            },
            expected: {
              '@beta/no-gamma': [
                'warn',
              ],
              '@beta/no-delta': [
                'error',
              ],
            },
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const received = builder.buildRuleConfigLookup()

          expect(received)
            .toStrictEqual(expected)
        })
      })
    })

    describe('when manifest.defaultOptions is given', () => {
      describe('should be [severity, ...defaultOptions]', () => {
        /**
         * @type {Array<{
         *   input: ConstructorParameters<typeof ESLintPluginBuilder>[0]
         *   expected: ReturnType<ESLintPluginBuilder['buildRuleConfigLookup']>
         * }>}
         */
        const cases = [
          {
            input: {
              pluginScope: '@alpha',
              category: 'first',
              ruleManifestLookup: {
                'no-alpha': {
                  meta: { messages: { unexpected: 'Unexpected 001.' } },
                  ListenerCtors: [],
                  // severity: undefined,
                  defaultOptions: [
                    'always',
                  ],
                },
                'no-beta': {
                  meta: { messages: { unexpected: 'Unexpected 002.' } },
                  ListenerCtors: [],
                  severity: 'warn',
                  defaultOptions: [
                    { max: 1 },
                    'never',
                  ],
                },
                'no-gamma': {
                  meta: { messages: { unexpected: 'Unexpected 003.' } },
                  ListenerCtors: [],
                  severity: 'off',
                },
              },
            },
            expected: {
              '@alpha/first/no-alpha': [
                'error',
                'always',
              ],
              '@alpha/first/no-beta': [
                'warn',
                { max: 1 },
                'never',
              ],
              '@alpha/first/no-gamma': [
                'off',
              ],
            },
          },
          {
            input: {
              pluginScope: '@beta',
              category: null,
              ruleManifestLookup: {
                'no-delta': {
                  meta: { messages: { unexpected: 'Unexpected 004.' } },
                  ListenerCtors: [],
                  // severity: undefined,
                  defaultOptions: [
                    { min: 2 },
                  ],
                },
              },
            },
            expected: {
              '@beta/no-delta': [
                'error',
                { min: 2 },
              ],
            },
          },
        ]

        test.each(cases)('pluginScope: $input.pluginScope', ({ input, expected }) => {
          const builder = new ESLintPluginBuilder(input)

          const received = builder.buildRuleConfigLookup()

          expect(received)
            .toStrictEqual(expected)
        })
      })
    })
  })
})
