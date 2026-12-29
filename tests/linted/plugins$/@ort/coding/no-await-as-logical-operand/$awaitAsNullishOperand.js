export default {
  /**
   * Check the alpha by the nullish coalescing with an await inside a call.
   *
   * @param {*} alphaId
   * @returns {Promise<*>} Whether the alpha is present.
   */
  async checkByNullish (alphaId) {
    const isPresent = alphaId
      ?? this.isError(await this.loadAlpha(alphaId)) // ❌ `@ort/coding/no-await-as-logical-operand`

    return isPresent
  },
}
