import StubRuleContext from '../../../stubs/StubRuleContext.js'

describe('StubRuleContext', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      const alphaEnvelope = {
        id: '@alpha/first/no-alpha',
        options: ['always'],
        settings: { react: { version: 'detect' } },
        parserPath: '/home/user/alpha/node_modules/espree/espree.js',
        parserOptions: {
          ecmaVersion: 2023,
          sourceType: 'module',
        },
        languageOptions: {
          ecmaVersion: 2023,
          sourceType: 'module',
        },
        sourceCode: { text: 'const alpha = true' },
        cwd: '/home/user/alpha',
        filename: '/stub/cwd/lib/filename-alpha.js',
        physicalFilename: '/stub/cwd/lib/physical-filename-alpha.js',
      }
      const betaEnvelope = {
        id: '@beta/first/no-beta',
        options: ['never'],
        settings: { react: { version: '18.3.1' } },
        parserPath: '/home/user/beta/node_modules/@babel/eslint-parser/lib/index.cjs',
        parserOptions: {
          ecmaVersion: 2022,
          sourceType: 'script',
        },
        languageOptions: {
          ecmaVersion: 2022,
          sourceType: 'commonjs',
        },
        sourceCode: { text: 'const beta = true' },
        cwd: '/home/user/beta',
        filename: '/stub/cwd/lib/filename-beta.js',
        physicalFilename: '/stub/cwd/lib/physical-filename-beta.js',
      }

      describe('#id', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: '@alpha/first/no-alpha',
          },
          {
            input: betaEnvelope,
            expected: '@beta/first/no-beta',
          },
        ]

        test.each(cases)('id: $input.id', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('id', expected)
        })
      })

      describe('#options', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: ['always'],
          },
          {
            input: betaEnvelope,
            expected: ['never'],
          },
        ]

        test.each(cases)('options[0]: $input.options.0', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('options', expected)
        })
      })

      describe('#settings', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: { react: { version: 'detect' } },
          },
          {
            input: betaEnvelope,
            expected: { react: { version: '18.3.1' } },
          },
        ]

        test.each(cases)('settings.react.version: $input.settings.react.version', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('settings', expected)
        })
      })

      describe('#parserPath', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: '/home/user/alpha/node_modules/espree/espree.js',
          },
          {
            input: betaEnvelope,
            expected: '/home/user/beta/node_modules/@babel/eslint-parser/lib/index.cjs',
          },
        ]

        test.each(cases)('parserPath: $input.parserPath', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('parserPath', expected)
        })
      })

      describe('#parserOptions', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: {
              ecmaVersion: 2023,
              sourceType: 'module',
            },
          },
          {
            input: betaEnvelope,
            expected: {
              ecmaVersion: 2022,
              sourceType: 'script',
            },
          },
        ]

        test.each(cases)('parserOptions.sourceType: $input.parserOptions.sourceType', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('parserOptions', expected)
        })
      })

      describe('#languageOptions', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: {
              ecmaVersion: 2023,
              sourceType: 'module',
            },
          },
          {
            input: betaEnvelope,
            expected: {
              ecmaVersion: 2022,
              sourceType: 'commonjs',
            },
          },
        ]

        test.each(cases)('languageOptions.sourceType: $input.languageOptions.sourceType', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('languageOptions', expected)
        })
      })

      describe('#sourceCode', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: { text: 'const alpha = true' },
          },
          {
            input: betaEnvelope,
            expected: { text: 'const beta = true' },
          },
        ]

        test.each(cases)('sourceCode.text: $input.sourceCode.text', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('sourceCode', expected)
        })
      })

      describe('#cwd', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: '/home/user/alpha',
          },
          {
            input: betaEnvelope,
            expected: '/home/user/beta',
          },
        ]

        test.each(cases)('cwd: $input.cwd', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('cwd', expected)
        })
      })

      describe('#filename', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: '/stub/cwd/lib/filename-alpha.js',
          },
          {
            input: betaEnvelope,
            expected: '/stub/cwd/lib/filename-beta.js',
          },
        ]

        test.each(cases)('filename: $input.filename', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('filename', expected)
        })
      })

      describe('#physicalFilename', () => {
        const cases = [
          {
            input: alphaEnvelope,
            expected: '/stub/cwd/lib/physical-filename-alpha.js',
          },
          {
            input: betaEnvelope,
            expected: '/stub/cwd/lib/physical-filename-beta.js',
          },
        ]

        test.each(cases)('physicalFilename: $input.physicalFilename', ({ input, expected }) => {
          const received = new StubRuleContext(input)

          expect(received)
            .toHaveProperty('physicalFilename', expected)
        })
      })
    })
  })
})

describe('StubRuleContext', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      const AlphaStubRuleContext = class extends StubRuleContext {}
      const BetaStubRuleContext = class extends StubRuleContext {}

      const cases = [
        { tally: { ContextCtor: StubRuleContext } },
        { tally: { ContextCtor: AlphaStubRuleContext } },
        { tally: { ContextCtor: BetaStubRuleContext } },
      ]

      describe.each(cases)('ContextCtor: $tally.ContextCtor.name', ({ tally }) => {
        const envelopeCases = [
          { envelope: { filename: '/stub/cwd/lib/filename-alpha.js' } },
          { envelope: { filename: '/stub/cwd/lib/filename-beta.js' } },
        ]

        test.each(envelopeCases)('filename: $envelope.filename', ({ envelope }) => {
          const received = tally.ContextCtor.create(envelope)

          expect(received)
            .toBeInstanceOf(tally.ContextCtor)
        })
      })
    })

    describe('should call constructor', () => {
      const cases = [
        {
          tally: {
            id: '@alpha/first/no-alpha',
            options: ['never'],
            settings: { react: { version: '18.3.1' } },
            parserPath: '/home/user/alpha/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2021,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2021,
              sourceType: 'module',
            },
            sourceCode: { text: 'const alpha = true' },
            cwd: '/home/user/alpha',
            filename: '/stub/cwd/lib/filename-alpha.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-alpha.js',
          },
        },
        {
          tally: {
            id: '@beta/first/no-beta',
            options: [{ max: 5 }],
            settings: { jsdoc: { mode: 'jsdoc' } },
            parserPath: '/home/user/beta/node_modules/@babel/eslint-parser/lib/index.cjs',
            parserOptions: {
              ecmaVersion: 2020,
              sourceType: 'script',
            },
            languageOptions: {
              ecmaVersion: 2020,
              sourceType: 'commonjs',
            },
            sourceCode: { text: 'const beta = true' },
            cwd: '/home/user/beta',
            filename: '/stub/cwd/lib/filename-beta.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-beta.js',
          },
        },
      ]

      test.each(cases)('filename: $tally.filename', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(StubRuleContext)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })

    describe('should fill default value', () => {
      const cases = [
        {
          label: '[OMIT] id:',
          input: {
            // id: undefined,
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/neutral-rule-name', // 👀
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] options:',
          input: {
            id: '@omega/stub/no-omega',
            // options: undefined,
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [], // 👀
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] settings:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            // settings: undefined,
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: {}, // 👀
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] parserPath:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            // parserPath: undefined,
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            // parserPath: undefined,
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] parserOptions:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            // parserOptions: undefined,
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {}, // 👀
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] languageOptions:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            // languageOptions: undefined,
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {}, // 👀
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] sourceCode:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            // sourceCode: undefined,
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: {}, // 👀
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] cwd:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            // cwd: undefined,
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/stub/cwd', // 👀
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] filename:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            // filename: undefined,
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/stub-filename.js', // 👀
            physicalFilename: '/stub/cwd/lib/physical-filename-omega.js',
          },
        },
        {
          label: '[OMIT] physicalFilename:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            // physicalFilename: undefined,
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/lib/filename-omega.js',
            physicalFilename: '/stub/cwd/lib/filename-omega.js', // 👀
          },
        },
        {
          label: '[OMIT] filename, physicalFilename:',
          input: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            // filename: undefined,
            // physicalFilename: undefined,
          },
          expected: {
            id: '@omega/stub/no-omega',
            options: [{ max: 7 }],
            settings: { jsdoc: { mode: 'closure' } },
            parserPath: '/home/user/omega/node_modules/espree/espree.js',
            parserOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            languageOptions: {
              ecmaVersion: 2019,
              sourceType: 'module',
            },
            sourceCode: { text: 'const omega = true' },
            cwd: '/home/user/omega',
            filename: '/stub/cwd/stub-filename.js', // 👀
            physicalFilename: '/stub/cwd/stub-filename.js', // 👀
          },
        },
        {
          label: '[OMIT] all',
          input: {
            // id: undefined,
            // options: undefined,
            // settings: undefined,
            // parserPath: undefined,
            // parserOptions: undefined,
            // languageOptions: undefined,
            // sourceCode: undefined,
            // cwd: undefined,
            // filename: undefined,
            // physicalFilename: undefined,
          },
          expected: { // all-omitted is an edge case, so it goes last
            id: '@omega/stub/neutral-rule-name', // 👀
            options: [], // 👀
            settings: {}, // 👀
            parserOptions: {}, // 👀
            languageOptions: {}, // 👀
            sourceCode: {}, // 👀
            cwd: '/stub/cwd', // 👀
            filename: '/stub/cwd/stub-filename.js', // 👀
            physicalFilename: '/stub/cwd/stub-filename.js', // 👀
          },
        },
      ]

      test.each(cases)('$label', ({ input, expected }) => {
        const SpyClass = constructorSpy.spyOn(StubRuleContext)

        SpyClass.create(input)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(expected)
      })

      test('with no arguments', () => {
        const expected = {
          id: '@omega/stub/neutral-rule-name',
          options: [],
          settings: {},
          parserOptions: {},
          languageOptions: {},
          sourceCode: {},
          cwd: '/stub/cwd',
          filename: '/stub/cwd/stub-filename.js',
          physicalFilename: '/stub/cwd/stub-filename.js',
        }

        const SpyClass = constructorSpy.spyOn(StubRuleContext)

        SpyClass.create()

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(expected)
      })
    })
  })
})

describe('StubRuleContext', () => {
  describe('#report()', () => {
    describe('should not throw error', () => {
      const cases = [
        { input: { filename: '/stub/cwd/lib/filename-alpha.js' } },
        { input: { filename: '/stub/cwd/lib/filename-beta.js' } },
      ]

      describe.each(cases)('filename: $input.filename', ({ input }) => {
        const reportEnvelopeCases = [
          {
            reportEnvelope: {
              messageId: 'unexpected',
              loc: {
                line: 12,
                column: 4,
              },
            },
          },
          {
            reportEnvelope: {
              messageId: 'forbidden',
              loc: {
                line: 34,
                column: 8,
              },
            },
          },
        ]

        test.each(reportEnvelopeCases)('messageId: $reportEnvelope.messageId', ({ reportEnvelope }) => {
          const context = StubRuleContext.create(input)

          expect(() => context.report(reportEnvelope))
            .not
            .toThrow()
        })
      })
    })
  })
})
