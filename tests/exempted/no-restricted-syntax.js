/* eslint-disable max-classes-per-file */

const alpha = new FormData() // ✅️ ignore Identifier[name=/.+(?<!Form)Data$/] of `no-restricted-syntax` against FormData

// -----------------------------------------------------------------------------

const cancelledAt = null // ✅️ `cancelled` of `no-restricted-syntax`

// -----------------------------------------------------------------------------

// For no short-circuit evaluation with || operator
/** @type {number} */
const shortCircuitBaseValue = 999

const betaValue = shortCircuitBaseValue === 0 || alpha.values // ✅️ { selector: 'LogicalExpression[operator=||] > Literal' } of `no-restricted-syntax`

// -----------------------------------------------------------------------------

const RequestInfo = class {} // ✅️ ignore Identifier[name=/.+(?<!Request)Info$/] of `no-restricted-syntax` against RequestInfo

localStorage.getItem('key') // ✅️ ignore Identifier[name=/.+(?<!get|set|remove|named)Item$/] of `no-restricted-syntax` against getItem
localStorage.setItem('key', 'value') // ✅️ ignore Identifier[name=/.+(?<!get|set|remove|named)Item$/] of `no-restricted-syntax` against setItem
localStorage.removeItem('key') // ✅️ ignore Identifier[name=/.+(?<!get|set|remove|named)Item$/] of `no-restricted-syntax` against removeItem
const rule = { minItems: null, maxItems: null } // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against minItems and maxItems
const { style } = document.createElement('div')
style.alignItems = 'center' // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against alignItems
style.webkitAlignItems = 'center' // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against webkitAlignItems
style.placeItems = 'center' // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against placeItems
style.justifyItems = 'center' // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against justifyItems
const paymentDetails = { displayItems: [], additionalDisplayItems: [] } // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against displayItems and additionalDisplayItems
const numberOfItems = 0 // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against numberOfItems
const ClipboardItems = null // ✅️ ignore Identifier[name=/^(?!(?:minItems|…)$).+Items$/] of `no-restricted-syntax` against ClipboardItems

document.createElement('form')
  .elements
  .namedItem('name') // ✅️ ignore Identifier[name=/.+(?<!get|set|remove|named)Item$/] of `no-restricted-syntax` against namedItem

document.createElement('div')
  .classList // ✅️ ignore Identifier[name=/.+(?<!class|databaseInclude|GraphQL|RadioNode)List$/] of `no-restricted-syntax` against classList
  .add('unit-layout')
const isRadioNodeList = value => value instanceof RadioNodeList // ✅️ ignore Identifier[name=/.+(?<!class|databaseInclude|GraphQL|RadioNode)List$/] of `no-restricted-syntax` against RadioNodeList
const databaseIncludeList = [true] // ✅️ { selector: 'Identifier[name=/.+(?<!class|databaseInclude|GraphQL|RadioNode)List$/]' } of `no-restricted-syntax` against databaseIncludeList
const GraphQLList = null // ✅️ ignore Identifier[name=/.+(?<!class|databaseInclude|GraphQL|RadioNode)List$/] of `no-restricted-syntax` against GraphQLList

Array.isArray([]) // ✅️ ignore Identifier[name=/^(?!(?:isArray|…)$).+Array$/] of `no-restricted-syntax` against isArray
const bytes = new Uint8Array(4) // ✅️ ignore Identifier[name=/^(?!(?:isArray|…)$).+Array$/] of `no-restricted-syntax` against Uint8Array
const floats = new Float32Array(4) // ✅️ ignore Identifier[name=/^(?!(?:isArray|…)$).+Array$/] of `no-restricted-syntax` against Float32Array
const clamped = new Uint8ClampedArray(4) // ✅️ ignore Identifier[name=/^(?!(?:isArray|…)$).+Array$/] of `no-restricted-syntax` against Uint8ClampedArray
const converted = [].values()
  .toArray() // ✅️ ignore Identifier[name=/^(?!(?:isArray|…)$).+Array$/] of `no-restricted-syntax` against toArray
const fromArray = null // ✅️ ignore Identifier[name=/^(?!(?:isArray|…)$).+Array$/] of `no-restricted-syntax` against fromArray

const googleTagManager = {} // ✅️ ignore Identifier[name=/.+(?<!googleTag)Manager$/] of `no-restricted-syntax` against googleTagManager

/*
 * For members of DataTransfer
 */
const transfer = new DataTransfer()

transfer.getData() // ✅️ { selector: 'Identifier[name=/.+(?<!Form|get|set|clear|inline)Data$/]' } of `no-restricted-syntax`
transfer.setData('text/plain', 'value') // ✅️ { selector: 'Identifier[name=/.+(?<!Form|get|set|clear|inline)Data$/]' } of `no-restricted-syntax`
transfer.clearData() // ✅️ { selector: 'Identifier[name=/.+(?<!Form|get|set|clear|inline)Data$/]' } of `no-restricted-syntax`

const gammaPayload = {
  inlineData: { // ✅️ { selector: 'Identifier[name=/.+(?<!Form|get|set|clear|inline)Data$/]' } of `no-restricted-syntax`
    mimeType: 'text/plain',
    value: 'Hello World',
  },
}

/*
 * For FFUtils
 */
const FFUtils = null // ✅️ ignore Identifier[name=/.+(?<!FF)Utils$/] of `no-restricted-syntax` against FFUtils
const FFUtil = null // ✅️ ignore Identifier[name=/.+(?<!FF)Util$/] of `no-restricted-syntax` against FFUtil

// -----------------------------------------------------------------------------

// For no constructor with calling function
class DeltaClass {
  /**
   * Constructor of this class.
   */
  constructor () {
    this.first = new Map() // ✅️ { selector: 'MethodDefinition[kind=constructor] BlockStatement CallExpression:not([callee.type=Super])' } of `no-restricted-syntax`
    this.second = new Set() // ✅️ { selector: 'MethodDefinition[kind=constructor] BlockStatement CallExpression:not([callee.type=Super])' } of `no-restricted-syntax`
    this.third = new WeakMap() // ✅️ { selector: 'MethodDefinition[kind=constructor] BlockStatement CallExpression:not([callee.type=Super])' } of `no-restricted-syntax`
    this.fourth = new WeakSet() // ✅️ { selector: 'MethodDefinition[kind=constructor] BlockStatement CallExpression:not([callee.type=Super])' } of `no-restricted-syntax`

    this.fifth = new Date() // ✅️ { selector: 'MethodDefinition[kind=constructor] BlockStatement CallExpression:not([callee.type=Super])' } of `no-restricted-syntax`
    this.sixth = new Error('message') // ✅️ { selector: 'MethodDefinition[kind=constructor] BlockStatement CallExpression:not([callee.type=Super])' } of `no-restricted-syntax`
  }
}

class EpsilonClass extends DeltaClass {
  /**
   * Constructor of this class.
   */
  constructor () {
    super() // ✅️ { selector: 'MethodDefinition[kind=constructor] BlockStatement CallExpression:not([callee.type=Super])' } of `no-restricted-syntax`

    this.last = []
  }
}

// -----------------------------------------------------------------------------

/**
 * Zeta class. (not static class)
 */
class ZetaClass { // ✅️ { selector: 'xxx' } of `no-restricted-syntax`
  /**
   * Constructor of this class.
   *
   * @param {{
   *   value: number
   * }} params - Parameters for the constructor.
   */
  constructor ({
    value,
  }) {
    this.value = value
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof ZetaClass ? X : never} T, X
   * @param {{
   *   value: number
   * }} params - Parameters for the factory method.
   * @returns {InstanceType<T>} Instance of the class.
   * @this {T}
   */
  static create ({
    value,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        value,
      })
    )
  }
}

/**
 * Ita class.
 */
class ItaClass extends ZetaClass { // ✅️ { selector: 'xxx' } of `no-restricted-syntax`
  /**
   * Do first.
   */
  static doFirst () {
    // Do something
  }

  /**
   * Do second.
   */
  static doSecond () {
    // Do something else
  }
}

export default {
  alpha,
  cancelledAt,
  betaValue,
  RequestInfo,
  rule,
  style,
  paymentDetails,
  numberOfItems,
  ClipboardItems,
  bytes,
  floats,
  clamped,
  converted,
  fromArray,
  isRadioNodeList,
  databaseIncludeList,
  GraphQLList,
  googleTagManager,

  gammaPayload,
  FFUtils,
  FFUtil,
  DeltaClass,
  EpsilonClass,

  ZetaClass,
  ItaClass,
}
