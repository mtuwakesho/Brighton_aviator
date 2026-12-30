export default function Flight({m, state}) {
  const p = Math.min(1, Math.log(m) / Math.log(10))
  const x = 30 + p * 290, y = 170 - p * p * 130
  return <div className={'flight ' + state}>
    <svg viewBox="0 0 370 200" role="img" aria-label="Simulated flight">
      <path d={`M10 185 Q${x * 0.6} 185 ${x} ${y}`} className="trail"/>
      <g transform={`translate(${x} ${y})`}><g className="plane">
        <path d="M-18 2L14 -5Q24 -4 22 0L12 5L2 6L-8 17L-13 16L-8 6L-16 7L-22 -5L-17 -6L-11 0Z"/>
      </g></g>
    </svg>
    <div className="multi">{m.toFixed(2)}x<small>{state === 'crashed' ? 'Simulated round ended' : 'Simulation'}</small></div>
  </div>
}
