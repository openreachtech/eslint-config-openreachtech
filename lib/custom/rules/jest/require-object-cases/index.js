import meta from './meta.js'

import CallExpressionListener from './listeners/CallExpressionListener.js'

export default {
  meta,
  ListenerCtors: [
    CallExpressionListener,
  ],
}
