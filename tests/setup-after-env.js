import {
  jest as jestGlobal,
} from '@jest/globals'

/*
 * Set global variables.
 *
 * `jest` is not a global in native ES modules, which this package's tests are.
 */
globalThis.jest = jestGlobal

/*
 * Set global hooks.
 */
afterEach(() => {
  jest.restoreAllMocks()
})
