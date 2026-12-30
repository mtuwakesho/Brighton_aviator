// Demo only: a random number made in your browser. Not connected to any real game.
export function crashPoint() {
  const r = Math.random()
  return Math.min(100, Math.max(1, Math.floor(99 / (1 - r)) / 100))
}
export function stats(rounds) {
  if (!rounds.length) return null
  const v = rounds.map(r => r.m).sort((a, b) => a - b)
  const n = v.length
  const avg = v.reduce((a, b) => a + b, 0) / n
  const median = n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2
  const sd = Math.sqrt(v.reduce((a, b) => a + (b - avg) ** 2, 0) / n)
  return { n, avg, median, sd, high: v[n - 1], low: v[0] }
}
export const BANDS = [[1, 1.5], [1.5, 2], [2, 3], [3, 5], [5, 10], [10, Infinity]]
export const distribution = rounds => BANDS.map(([a, b]) => ({
  band: b === Infinity ? `${a}x+` : `${a}-${b}x`,
  rounds: rounds.filter(r => r.m >= a && r.m < b).length
}))
