import meta from './meta.js'
import messageSelectorLookup from './message-selector-lookup.js'

import SelectorListenerCtorsBuilder from '../../../SelectorListenerCtorsBuilder.js'

export default {
  meta,
  ListenerCtors: SelectorListenerCtorsBuilder.create({
    messageSelectorLookup,
  })
    .buildListenerCtors(),
}
