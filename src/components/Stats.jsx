import {stats} from '../utils/sim.js'
export default function Stats({rounds}) {
  const s = stats(rounds)
  if (!s) return <p className="card">No demo rounds yet. <a href="#simulator">Run one in the simulator</a>.</p>
  const items = [['Rounds', s.n], ['Average', s.avg.toFixed(2) + 'x'], ['Median', s.median.toFixed(2) + 'x'],
    ['Highest', s.high.toFixed(2) + 'x'], ['Lowest', s.low.toFixed(2) + 'x'], ['Volatility (SD)', s.sd.toFixed(2)]]
  return <dl className="stats">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
}
