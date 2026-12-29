const alpha = Math.floor(1.5) // ✅️ `no-restricted-properties`
const beta = crypto.randomUUID() // ✅️ `no-restricted-properties`

export default {
  alpha,
  beta,
}
