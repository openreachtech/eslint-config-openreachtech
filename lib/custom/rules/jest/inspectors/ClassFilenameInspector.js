import path from 'node:path'

const CLASS_FILENAME_REGEX = /^(?=.*[a-z])[A-Z][A-Za-z0-9]*$/u

/**
 * Inspector of the file name of a test file.
 *
 * It answers whether the file is named as a class is,
 * and what its name is without the extension.
 */
export default class ClassFilenameInspector {
  /**
   * Constructor.
   *
   * @param {{
   *   filename: string
   * }} params - Parameters of constructor.
   */
  constructor ({
    filename,
  }) {
    this.filename = filename
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof ClassFilenameInspector ? X : never} T, X
   * @param {{
   *   filename: string
   * }} params - Parameters of factory method.
   * @returns {InstanceType<T>} Instance of this class.
   * @this {T}
   * @public
   */
  static create ({
    filename,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        filename,
      })
    )
  }

  /**
   * get: `node:path` module.
   *
   * @returns {typeof path} Module `node:path`.
   */
  static get path () {
    return path
  }

  /**
   * get: Constructor of this class.
   *
   * @returns {typeof ClassFilenameInspector} Constructor of this class.
   */
  get Ctor () {
    return /** @type {typeof ClassFilenameInspector} */ (this.constructor)
  }

  /**
   * Whether the file name is invalid as the file name of a class test.
   *
   * @returns {boolean} `true` if the file name is invalid.
   * @public
   */
  isInvalidFilename () {
    return !this.isValidFilename()
  }

  /**
   * Whether the file name is valid as the file name of a class test.
   * The name is the name of a class: in `PascalCase` and holding a lowercase letter.
   *
   * @returns {boolean} `true` if the file name is valid.
   * @public
   */
  isValidFilename () {
    return CLASS_FILENAME_REGEX.test(
      this.extractBasename()
    )
  }

  /**
   * Extract the file name without the extension.
   *
   * @returns {string} File name without the extension.
   * @public
   */
  extractBasename () {
    const extension = this.Ctor.path.extname(this.filename)

    return this.Ctor.path.basename(
      this.filename,
      extension
    )
  }
}
