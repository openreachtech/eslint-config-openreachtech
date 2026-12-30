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
    return this.condition // ❌ `@ort/coding/no-branch-in-getter`
      ? 'first'
      : 'second'
  }
}

export default {
  Alpha,
}
