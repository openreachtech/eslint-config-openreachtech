import path from 'node:path'

import ClassFilenameInspector from '../../../../../../lib/custom/rules/jest/inspectors/ClassFilenameInspector.js'

describe('ClassFilenameInspector', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#filename', () => {
        const cases = [
          {
            input: { filename: '/stub/cwd/tests/__tests__/Alpha.js' },
            expected: '/stub/cwd/tests/__tests__/Alpha.js',
          },
          {
            input: { filename: '/stub/cwd/Beta.js' },
            expected: '/stub/cwd/Beta.js',
          },
        ]

        test.each(cases)('filename: $input.filename', ({ input, expected }) => {
          const received = new ClassFilenameInspector(input)

          expect(received)
            .toHaveProperty('filename', expected)
        })
      })
    })
  })
})

describe('ClassFilenameInspector', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      const AlphaInspector = class extends ClassFilenameInspector {}
      const BetaInspector = class extends ClassFilenameInspector {}

      const cases = [
        { tally: { InspectorCtor: ClassFilenameInspector } },
        { tally: { InspectorCtor: AlphaInspector } },
        { tally: { InspectorCtor: BetaInspector } },
      ]

      describe.each(cases)('InspectorCtor: $tally.InspectorCtor.name', ({ tally }) => {
        const envelopeCases = [
          { envelope: { filename: '/stub/cwd/Alpha.js' } },
          { envelope: { filename: '/stub/cwd/Beta.js' } },
        ]

        test.each(envelopeCases)('filename: $envelope.filename', ({ envelope }) => {
          const received = tally.InspectorCtor.create(envelope)

          expect(received)
            .toBeInstanceOf(tally.InspectorCtor)
        })
      })
    })

    describe('should call constructor', () => {
      const cases = [
        { tally: { filename: '/stub/cwd/tests/__tests__/Alpha.js' } },
        { tally: { filename: '/stub/cwd/Beta.js' } },
      ]

      test.each(cases)('filename: $tally.filename', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(ClassFilenameInspector)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('ClassFilenameInspector', () => {
  describe('.get:path', () => {
    describe('when called as is', () => {
      test('should be the node:path module', () => {
        const received = ClassFilenameInspector.path

        expect(received)
          .toBe(path) // same reference
      })
    })
  })
})

describe('ClassFilenameInspector', () => {
  describe('#get:Ctor', () => {
    describe('should be own constructor', () => {
      const AlphaInspector = class extends ClassFilenameInspector {}
      const BetaInspector = class extends ClassFilenameInspector {}

      const cases = [
        { tally: { InspectorCtor: ClassFilenameInspector } },
        { tally: { InspectorCtor: AlphaInspector } },
        { tally: { InspectorCtor: BetaInspector } },
      ]

      describe.each(cases)('InspectorCtor: $tally.InspectorCtor.name', ({ tally }) => {
        const envelopeCases = [
          { envelope: { filename: '/stub/cwd/Alpha.js' } },
          { envelope: { filename: '/stub/cwd/Beta.js' } },
        ]

        test.each(envelopeCases)('filename: $envelope.filename', ({ envelope }) => {
          const inspector = new tally.InspectorCtor(envelope)

          const received = inspector.Ctor

          expect(received)
            .toBe(tally.InspectorCtor) // same reference
        })
      })
    })
  })
})

describe('ClassFilenameInspector', () => {
  describe('#isInvalidFilename()', () => {
    describe('should be truthy', () => {
      const cases = [
        { input: { filename: '/stub/cwd/alpha.js' } },
        { input: { filename: '/stub/cwd/ALPHA.js' } },
        { input: { filename: '/stub/cwd/Alpha.test.js' } },
        { input: { filename: '/stub/cwd/Alpha-Beta.js' } },
      ]

      test.each(cases)('filename: $input.filename', ({ input }) => {
        const inspector = ClassFilenameInspector.create(input)

        const received = inspector.isInvalidFilename()

        expect(received)
          .toBeTruthy()
      })
    })

    describe('should be falsy', () => {
      const cases = [
        { input: { filename: '/stub/cwd/tests/__tests__/AccountClass.js' } },
        { input: { filename: '/stub/cwd/Beta2.js' } },
        { input: { filename: 'Gamma.mjs' } },
      ]

      test.each(cases)('filename: $input.filename', ({ input }) => {
        const inspector = ClassFilenameInspector.create(input)

        const received = inspector.isInvalidFilename()

        expect(received)
          .toBeFalsy()
      })
    })
  })
})

describe('ClassFilenameInspector', () => {
  describe('#isValidFilename()', () => {
    describe('should be truthy', () => {
      const cases = [
        { input: { filename: '/stub/cwd/tests/__tests__/AccountClass.js' } },
        { input: { filename: '/stub/cwd/Beta2.js' } },
        { input: { filename: 'Gamma.mjs' } },
      ]

      test.each(cases)('filename: $input.filename', ({ input }) => {
        const inspector = ClassFilenameInspector.create(input)

        const received = inspector.isValidFilename()

        expect(received)
          .toBeTruthy()
      })
    })

    describe('should be falsy', () => {
      const cases = [
        { input: { filename: '/stub/cwd/alpha.js' } },
        { input: { filename: '/stub/cwd/ALPHA.js' } },
        { input: { filename: '/stub/cwd/Alpha.test.js' } },
        { input: { filename: '/stub/cwd/Alpha-Beta.js' } },
      ]

      test.each(cases)('filename: $input.filename', ({ input }) => {
        const inspector = ClassFilenameInspector.create(input)

        const received = inspector.isValidFilename()

        expect(received)
          .toBeFalsy()
      })
    })
  })
})

describe('ClassFilenameInspector', () => {
  describe('#extractBasename()', () => {
    describe('should be the file name without the extension', () => {
      const cases = [
        {
          input: { filename: '/stub/cwd/tests/Alpha.js' },
          expected: 'Alpha',
        },
        {
          input: { filename: '/stub/cwd/Beta.test.js' },
          expected: 'Beta.test',
        },
        {
          input: { filename: '/stub/cwd/Gamma' },
          expected: 'Gamma',
        },
        {
          input: { filename: '/stub/cwd/delta.mjs' },
          expected: 'delta',
        },
      ]

      test.each(cases)('filename: $input.filename', ({ input, expected }) => {
        const inspector = ClassFilenameInspector.create(input)

        const received = inspector.extractBasename()

        expect(received)
          .toBe(expected)
      })
    })
  })
})
