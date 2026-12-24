/**
 * Stub of the context ESLint hands to `create()` of a rule.
 *
 * It answers the values it is given. `.create()` fills what is omitted, and `report()` does nothing so that a spy can watch the call.
 */
export default class StubRuleContext {
  /**
   * Constructor.
   *
   * @param {{
   *   id: string
   *   options: Array<unknown>
   *   settings: Record<string, unknown>
   *   parserPath?: string
   *   parserOptions: Record<string, unknown>
   *   languageOptions: Record<string, unknown>
   *   sourceCode: object
   *   cwd: string
   *   filename: string
   *   physicalFilename: string
   * }} params - Parameters of constructor.
   */
  constructor ({
    id,
    options,
    settings,
    parserPath,
    parserOptions,
    languageOptions,
    sourceCode,
    cwd,
    filename,
    physicalFilename,
  }) {
    this.id = id
    this.options = options
    this.settings = settings
    this.parserPath = parserPath
    this.parserOptions = parserOptions
    this.languageOptions = languageOptions
    this.sourceCode = sourceCode
    this.cwd = cwd
    this.filename = filename
    this.physicalFilename = physicalFilename
  }

  /**
   * Factory method.
   *
   * @param {{
   *   id?: string
   *   options?: Array<unknown>
   *   settings?: Record<string, unknown>
   *   parserPath?: string
   *   parserOptions?: Record<string, unknown>
   *   languageOptions?: Record<string, unknown>
   *   sourceCode?: object
   *   cwd?: string
   *   filename?: string
   *   physicalFilename?: string
   * }} [params] - Parameters of factory method.
   * @returns {Rule.RuleContext} Stub of the context.
   * @public
   */
  static create ({
    id = '@omega/stub/neutral-rule-name',
    options = [],
    settings = {},
    parserPath,
    parserOptions = {},
    languageOptions = {},
    sourceCode = {},
    cwd = '/stub/cwd',
    filename = '/stub/cwd/stub-filename.js',
    physicalFilename = filename,
  } = {}) {
    return /** @type {*} */ (
      new this({
        id,
        options,
        settings,
        parserPath,
        parserOptions,
        languageOptions,
        sourceCode,
        cwd,
        filename,
        physicalFilename,
      })
    )
  }

  /**
   * Report a violation. It does nothing.
   *
   * @param {Rule.ReportDescriptor} violation - Violation to report.
   * @returns {void}
   * @public
   */
  report (violation) {
    // Does nothing. A spy watches the call.
  }
}

/**
 * @import {
 *   Rule,
 * } from 'eslint'
 */
