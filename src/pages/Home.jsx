import Flight from '../components/Flight.jsx'
import Stats from '../components/Stats.jsx'
export default function Home({rounds}) {
  const last = rounds.at(-1)
  return <>
    <Flight m={last?.m ?? 1} state="idle"/>
    <p><a className="btn" href="#simulator">Start simulation</a> <a className="btn alt" href="#analytics">View analytics</a></p>
    <h2>Recent demo rounds</h2>
    <p className="chips">{rounds.length ? rounds.slice(-10).reverse().map(r => <span key={r.id} className={r.m >= 2 ? 'up' : ''}>{r.m.toFixed(2)}x</span>) : 'None yet.'}</p>
    <h2>Summary</h2><Stats rounds={rounds}/>
  </>
}
