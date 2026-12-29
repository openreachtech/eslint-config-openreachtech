class Alpha {
  /**
   * Constructor of this class.
   *
   * @param {*} kind
   */
  constructor (kind) {
    this.kind = kind
  }

  /**
   * get: Alpha.
   *
   * @returns {string} Alpha.
   */
  get alpha () {
    // eslint-disable-next-line no-restricted-syntax
    switch (this.kind) { // ❌ `@ort/coding/no-branch-in-getter`
      case 'first':
        return 'alpha'
      default:
        return 'beta'
    }
  }
}

export default {
  Alpha,
}
