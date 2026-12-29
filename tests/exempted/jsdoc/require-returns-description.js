/**
 * Lint sample for require-returns-description rule.
 */
class RequireReturnsDescription {
  /**
   * Constructor.
   *
   * @param {object} options
   */
  constructor (options) {
    this.options = options
  }

  // ✅ `jsdoc/require-returns-description`
  /**
   * @param {object} params
   * @returns {Array<object>}
   */
  method (params) {
    const extended = {
      ...params,
      options: this.options,
    }

    return [
      extended,
    ]
  }
}

// ✅ `jsdoc/require-returns-description`
/**
 * Alpha method.
 *
 * @param {object} first
 * @returns {object}
 */
function alphaMethod (first) {
  return {
    first,
  }
}

export default {
  RequireDescription: RequireReturnsDescription,
  alphaMethod,
}
