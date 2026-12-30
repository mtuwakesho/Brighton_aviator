const read = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? fallback } catch { return fallback }
}
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage blocked */ } }
export const loadRounds = () => {
  const d = read('bap-rounds', [])
  return Array.isArray(d) ? d.filter(r => Number.isFinite(r?.m) && Number.isFinite(r?.t) && Number.isInteger(r?.id)) : []
}
export const saveRounds = r => write('bap-rounds', r.slice(-500))
export const loadSettings = () => ({ sound: true, animation: true, ...read('bap-settings', {}) })
export const saveSettings = s => write('bap-settings', s)
export function beep() {
  try {
    const c = new AudioContext(), o = c.createOscillator(), g = c.createGain()
    o.frequency.value = 180; g.gain.value = 0.08
    o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 0.25)
    o.onended = () => c.close()
  } catch { /* no audio */ }
}
