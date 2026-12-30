describe('NamedClass', () => {
  describe('constructor', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('alpha', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => {
  describe('inheritance', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('beta', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => {
  describe('#gamma()', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('delta', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => {
  describe('.epsilon()', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('zeta', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => {
  describe('#get:eta', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('theta', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => {
  describe('.get:iota', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('kappa', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => {
  describe('#lambda', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('mu', () => {
      expect(true)
        .toBe(true)
    })
  })
})

describe('NamedClass', () => {
  describe('.nu', () => { // ✅ exempted `@ort/jest/require-member-describe`
    test('xi', () => {
      expect(true)
        .toBe(true)
    })
  })
})
