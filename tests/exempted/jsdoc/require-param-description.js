/**
 * Lint sample for require-param-description rule.
 */
class RequireParamDescription {
  // ✅ `jsdoc/require-param-description`
  /**
   * Constructor.
   *
   * @param {object} options
   */
  constructor (options) {
    this.options = options
  }

  // ✅ `jsdoc/require-param-description`
  /**
   * @param {object} params
   * @returns {*} - Any.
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

// ✅ `jsdoc/require-param-description`
/**
 * Alpha method.
 *
 * @param {object} first
 * @returns {object} - Generated object.
 */
function alphaMethod (first) {
  return {
    first,
  }
}

export default {
  RequireParamDescription,
  alphaMethod,
}
