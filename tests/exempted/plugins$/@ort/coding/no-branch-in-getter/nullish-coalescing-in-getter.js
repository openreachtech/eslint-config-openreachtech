class Alpha {
  /**
   * Constructor of this class.
   *
   * @param {*} entity
   */
  constructor (entity) {
    this.entity = entity
  }

  /**
   * get: Author.
   *
   * @returns {string | null} Author.
   */
  get author () {
    return this.entity.comment
      ?.author
      ?? null
  }
}

export default {
  Alpha,
}
