class Alpha {
  /**
   * Constructor of this class.
   *
   * @param {*} condition
   */
  constructor (condition) {
    this.condition = condition
  }

  /**
   * get: Alpha.
   *
   * @returns {string} Alpha.
   */
  get alpha () {
    if (this.condition) { // ❌ `@ort/coding/no-branch-in-getter`
      return 'first'
    }

    return 'second'
  }
}

export default {
  Alpha,
}
