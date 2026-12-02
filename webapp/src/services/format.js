export function fmt(n) {
  return n.toString().replace(/\B(?=(\d{3})+$)/g, " ");
}
