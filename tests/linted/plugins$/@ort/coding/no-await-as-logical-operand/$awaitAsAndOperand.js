export default {
  /**
   * Check the alpha by the logical AND with an await inside a negation.
   *
   * @param {*} alphaId
   * @returns {Promise<*>} Whether the alpha is present.
   */
  async checkByAnd (alphaId) {
    const isPresent = alphaId
      && !(await this.loadAlpha(alphaId)) // ❌ `@ort/coding/no-await-as-logical-operand`

    return isPresent
  },
}
