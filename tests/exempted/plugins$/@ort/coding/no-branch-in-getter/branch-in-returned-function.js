class Alpha {
  /**
   * Constructor of this class.
   *
   * @param {number} threshold
   */
  constructor (threshold) {
    this.threshold = threshold
  }

  /**
   * get: Classifier.
   *
   * @returns {function(number): string} Classifier.
   */
  get classifier () {
    return value => {
      if (value < this.threshold) { // ✅ exempted `@ort/coding/no-branch-in-getter`
        return 'low'
      }

      return value > this.threshold
        ? 'high' // ✅ exempted `@ort/coding/no-branch-in-getter`
        : 'equal'
    }
  }
}

export default {
  Alpha,
}
