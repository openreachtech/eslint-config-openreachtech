import meta from './meta.js'

import ExpressionStatementListener from './listeners/ExpressionStatementListener.js'

export default {
  meta,
  ListenerCtors: [
    ExpressionStatementListener,
  ],
}
