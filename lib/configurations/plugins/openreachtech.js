import openreachtechPlugin from 'eslint-plugin-openreachtech'

export default {
  plugins: {
    openreachtech: openreachtechPlugin,
  },

  rules: {
    'openreachtech/empty-line-after-super': [
      'error',
    ],
    'openreachtech/indent-in-infix-expression': [
      /*
       * Since `--fix` of this rule and of `@stylistic/indent-binary-ops` undo each other,
       * it is disabled temporarily.
       *
       * NOTE: `@stylistic/indent-binary-ops` keeps the indentation checked in the meantime.
       */
      'off', // 'error'
    ],
    'openreachtech/newline-per-parameter': [
      'error',
    ],
    'openreachtech/no-if-in-oneline': [
      'error',
    ],
    'openreachtech/no-unexpected-multiline': [
      /*
       * Since this rule has a bug with `--fix` option,
       * it is disabled temporarily.
       *
       * NOTE: Since there is `@stylistic/space-infix-ops` rule,
       * Perhaps it is OK to disable this rule permanently.
       */
      'off', // 'error'
    ],
  },
}
