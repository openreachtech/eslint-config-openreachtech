import type {
  Node as EstreeNode,
} from 'estree'

import type {
  ESLint,
  Linter,
  Rule,
} from 'eslint'

import type BaseListener from '../lib/custom/listeners/BaseListener.js'

/**
 * global types
 */
declare global {
  namespace ESLintType {
    type Handler = (node: EstreeNode) => void
    type Node = EstreeNode
    type Plugin = ESLint.Plugin
    type ReportDescriptor = Rule.ReportDescriptor
    type RuleContext = Rule.RuleContext
    type RuleManifest = {
      meta: RuleMeta
      ListenerCtors: Array<typeof BaseListener>
      severity?: Severity
      defaultOptions?: Array<unknown>
    }
    type RuleMeta = Rule.RuleMetaData
    type RuleModule = Rule.RuleModule
    type Severity = Linter.StringSeverity
  }
}
