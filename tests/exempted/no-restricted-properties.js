const alpha = Math.floor(1.5) // ✅️ `no-restricted-properties`
const beta = crypto.randomUUID() // ✅️ `no-restricted-properties`
const gamma = Object.entries({}) // ✅️ `no-restricted-properties`

export default {
  alpha,
  beta,
  gamma,
}
