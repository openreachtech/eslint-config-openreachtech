export default {
  /**
   * Check the alpha by the logical OR with an await inside Boolean().
   *
   * @param {*} alphaId
   * @returns {Promise<*>} Whether the alpha is present.
   */
  async checkByOr (alphaId) {
    const isPresent = alphaId
      || Boolean(await this.loadAlpha(alphaId)) // ❌ `@ort/coding/no-await-as-logical-operand`

    return isPresent
  },
}
