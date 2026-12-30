const source = {
  first: {
    second: null,
  },
}
const third = 3

const value = (
  source.first
    ?.second
    ?? third // ✅️ exempted `openreachtech/indent-in-infix-expression`
)

export default value
